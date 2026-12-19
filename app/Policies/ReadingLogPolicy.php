<?php

namespace App\Policies;

use App\Models\ReadingLog;
use App\Models\User;

class ReadingLogPolicy
{
    public function update(User $user, ReadingLog $log): bool
    {
        return $user->id === $log->user_id;
    }

    public function delete(User $user, ReadingLog $log): bool
    {
        return $user->id === $log->user_id;
    }
}
