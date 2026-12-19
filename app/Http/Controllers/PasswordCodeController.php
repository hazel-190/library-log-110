<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class PasswordCodeController extends Controller
{
    private const MINUTES = 10;
    private const MAX_TRIES = 5;

    public function show(Request $request): Response
    {
        return Inertia::render('auth/password-code', [
            'email' => $request->query('email'),
        ]);
    }

    public function send(Request $request): RedirectResponse
    {
        $email = strtolower($request->validate(['email' => ['required', 'email']])['email']);
        $user = User::whereRaw('lower(email) = ?', [$email])->first();

        if ($user) {
            $code = str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT);

            Cache::put($this->key($email), ['hash' => Hash::make($code), 'tries' => 0], now()->addMinutes(self::MINUTES));

            try {
                Mail::raw(
                    "Your Library Log password reset code is $code.\nIt expires in " . self::MINUTES . " minutes. If you did not ask for it, ignore this email.",
                    fn ($message) => $message->to($user->email)->subject('Your Library Log reset code'),
                );
            } catch (\Throwable $e) {
                report($e);

                throw ValidationException::withMessages([
                    'email' => 'We could not send the email right now. Please try again later.',
                ]);
            }
        }

        // Same answer whether or not the account exists, so emails cannot be guessed.
        return redirect()->route('password-code.show', ['email' => $email]);
    }

    public function reset(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'email' => ['required', 'email'],
            'code' => ['required', 'digits:6'],
            'password' => ['required', 'confirmed', Password::defaults()],
        ]);

        $email = strtolower($data['email']);
        $key = $this->key($email);
        $entry = Cache::get($key);

        if (! $entry || $entry['tries'] >= self::MAX_TRIES) {
            throw ValidationException::withMessages(['code' => 'This code has expired. Please request a new one.']);
        }

        if (! Hash::check($data['code'], $entry['hash'])) {
            $entry['tries']++;
            Cache::put($key, $entry, now()->addMinutes(self::MINUTES));

            throw ValidationException::withMessages(['code' => 'That code is not correct.']);
        }

        $user = User::whereRaw('lower(email) = ?', [$email])->first();

        if (! $user) {
            throw ValidationException::withMessages(['code' => 'This code has expired. Please request a new one.']);
        }

        $user->forceFill(['password' => $data['password']])->save();
        Cache::forget($key);

        return redirect()->route('login')->with('status', 'Your password was changed. You can log in now.');
    }

    private function key(string $email): string
    {
        return 'pwcode:' . sha1($email);
    }
}