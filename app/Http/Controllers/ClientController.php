<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Client;
use Illuminate\Http\Request;

class ClientController extends Controller
{
    public function index(Request $request)
    {
        return Inertia::render('CRM/Index', [
            'clients' => Client::with('assignedAgent')
                ->when($request->search, function($query, $search) {
                    $query->where('first_name', 'like', "%{$search}%")
                          ->orWhere('last_name', 'like', "%{$search}%")
                          ->orWhere('email', 'like', "%{$search}%");
                })
                ->latest()
                ->paginate(15)
                ->withQueryString(),
            'filters' => $request->only(['search']),
        ]);
    }

    public function show(Client $client)
    {
        return Inertia::render('CRM/Show', [
            'client' => $client->load(['assignedAgent', 'bookings']),
        ]);
    }
}
