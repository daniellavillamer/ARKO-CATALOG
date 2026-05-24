<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Seed Roles
        $roles = ['Curator', 'Staff', 'Member', 'Guest'];
        foreach ($roles as $role) {
            DB::table('roles')->updateOrInsert(
                ['roleName' => $role],
                ['roleName' => $role]
            );
        }

        // Seed Admin Curator User
        DB::table('users')->updateOrInsert(
            ['email' => 'admin@arko.com'],
            [
                'roleID' => 1,
                'username' => 'admin',
                'email' => 'admin@email.com',
                'password' => Hash::make('Admin@123'),
                'firstName' => 'Admin',
                'lastName' => 'User',
                'activeStatus' => true,
                'createdAt' => now(),
                'created_at' => now(),
                'updated_at' => now(),
            ]
        );
    }
}
