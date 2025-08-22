<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class UsersTableSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('users')->insert([
            [
                'user_name' => 'もふ1号',
                'email' => 'mofu1@example.com',
                'password' => Hash::make('password1'),
                'display_name' => 'mofu_1',
            ],
            [
                'user_name' => 'もふ2号',
                'email' => 'mofu2@example.com',
                'password' => Hash::make('password2'),
                'display_name' => 'mofu_2',
            ],
        ]);
    }
}
