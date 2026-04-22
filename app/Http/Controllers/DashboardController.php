<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Client;
use App\Models\Booking;
use App\Models\Quotation;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Dashboard', [
            'stats' => [
                'totalClients' => Client::count(),
                'activeBookings' => Booking::where('status', 'confirmed')->count(),
                'pendingQuotes' => Quotation::where('status', 'draft')->count(),
                'monthlyRevenue' => 124500, // Hardcoded for demo
            ],
            'recentClients' => Client::latest()->limit(5)->get(),
            'recentBookings' => Booking::with(['client'])->latest()->limit(5)->get(),
        ]);
    }
}
