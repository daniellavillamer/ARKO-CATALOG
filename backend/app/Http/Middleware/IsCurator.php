<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class IsCurator
{
    public function handle(Request $request, Closure $next)
    {
        $user = $request->user();

        if (!$user || $user->role->roleName !== 'Curator') {
            return response()->json(['message' => 'Unauthorized. Curator access required.'], 403);
        }

        return $next($request);
    }
}
