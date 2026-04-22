<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Team;
use App\Models\Client;
use App\Models\Destination;
use App\Models\DestinationPackage;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Roles
        $adminRole = Role::firstOrCreate(['name' => 'admin']);
        $agentRole = Role::firstOrCreate(['name' => 'agent']);

        // 2. Admin Account
        $admin = User::firstOrCreate(
            ['email' => 'admin@safarisales.com'],
            [
                'name' => 'Safari Admin',
                'password' => Hash::make('Admin@2026'),
            ]
        );
        $admin->assignRole($adminRole);

        // Jetstream Team for admin
        if ($admin->ownedTeams()->count() === 0) {
            $admin->ownedTeams()->save(Team::forceCreate([
                'user_id' => $admin->id,
                'name' => "Admin's Expedition Team",
                'personal_team' => true,
            ]));
        }

        // 3. Agent Account
        $agent = User::firstOrCreate(
            ['email' => 'agent@safarisales.com'],
            [
                'name' => 'John Safari',
                'password' => Hash::make('Agent@2026'),
            ]
        );
        $agent->assignRole($agentRole);

        // 4. Sample Destinations
        $serengeti = Destination::firstOrCreate(
            ['name' => 'Serengeti National Park'],
            [
                'country' => 'Tanzania',
                'description' => 'Home to the Great Migration and world-class luxury camps.',
                'status' => 'active',
            ]
        );

        $maasaiMara = Destination::firstOrCreate(
            ['name' => 'Maasai Mara'],
            [
                'country' => 'Kenya',
                'description' => 'Famed for its exceptional populations of lions, leopards, and cheetahs.',
                'status' => 'active',
            ]
        );

        // 5. Sample Packages
        DestinationPackage::firstOrCreate(
            ['name' => 'The Great Migration Luxe'],
            [
                'destination_id' => $serengeti->id,
                'description'   => 'A 7-day luxury experience following the herds.',
                'base_price_usd' => 4500,
                'duration_days' => 7,
                'duration_nights' => 6,
                'status'        => 'active',
            ]
        );

        // 6. Sample Clients
        Client::firstOrCreate(
            ['email' => 'traveler@gmail.com'],
            [
                'first_name' => 'David',
                'last_name' => 'Attenborough',
                'phone' => '+44 7700 900077',
                'country' => 'United Kingdom',
                'status' => 'active',
                'source' => 'website',
                'assigned_agent_id' => $agent->id,
            ]
        );

        Client::firstOrCreate(
            ['email' => 'safari_fan@example.com'],
            [
                'first_name' => 'Sarah',
                'last_name' => 'Wilder',
                'phone' => '+1 555 0199',
                'country' => 'USA',
                'status' => 'new',
                'source' => 'referral',
                'assigned_agent_id' => $agent->id,
            ]
        );
    }
}
