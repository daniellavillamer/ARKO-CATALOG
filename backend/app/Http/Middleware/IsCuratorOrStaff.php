<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class IsCuratorOrStaff
{
    public function handle(Request $request, Closure $next)
    {
        $user = $request->user();

        if (!$user || !in_array($user->role->roleName, ['Curator', 'Staff'])) {
            return response()->json(['message' => 'Unauthorized. Curator or Staff access required.'], 403);
        }

        return $next($request);
    }
}
