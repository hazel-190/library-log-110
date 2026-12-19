import { Link, useForm } from '@inertiajs/react';

import AuthShell from '@/components/library/auth-shell';

type Props = { status?: string; canResetPassword?: boolean; canRegister?: boolean };

export default function Login({ status, canResetPassword = true, canRegister = true }: Props) {
    const form = useForm({ email: '', password: '', remember: false });

    function submit(e: React.FormEvent) {
        e.preventDefault();
        form.post('/login', { onFinish: () => form.reset('password') });
    }

    return (
        <AuthShell title="Log in">
            {status && (
                <p role="status" className="ll-notice">
                    {status}
                </p>
            )}
            <form onSubmit={submit} className="ll-auth-form">
                <input
                    type="email"
                    className="ll-input"
                    placeholder="Email address"
                    aria-label="Email address"
                    autoComplete="email"
                    autoFocus
                    value={form.data.email}
                    onChange={(e) => form.setData('email', e.target.value)}
                />
                {form.errors.email && <small className="ll-error">{form.errors.email}</small>}

                <input
                    type="password"
                    className="ll-input"
                    placeholder="Password"
                    aria-label="Password"
                    autoComplete="current-password"
                    value={form.data.password}
                    onChange={(e) => form.setData('password', e.target.value)}
                />
                {form.errors.password && <small className="ll-error">{form.errors.password}</small>}

                <label className="ll-check">
                    <input type="checkbox" checked={form.data.remember} onChange={(e) => form.setData('remember', e.target.checked)} />
                    Keep me logged in
                </label>

                <button type="submit" className="ll-btn leaf block" disabled={form.processing}>
                    {form.processing ? 'Logging in…' : 'Log in'}
                </button>

                {canResetPassword && (
                    <Link href="/forgot-password" className="ll-auth-link">
                        Forgot password?
                    </Link>
                )}

                <hr className="ll-rule" />

                {canRegister && (
                    <Link href="/register" className="ll-btn block">
                        Create new account
                    </Link>
                )}
            </form>
        </AuthShell>
    );
}
