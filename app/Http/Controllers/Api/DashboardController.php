<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    /**
     * Statistik ringkas untuk dashboard mobile.
     *
     * Catatan: belum ada tabel ruangan/booking, jadi nilai ruangan & booking
     * masih placeholder (sama seperti proyek eypiay). Ganti dengan query asli
     * saat modelnya tersedia.
     */
    public function index(): JsonResponse
    {
        return response()->json([
            'totalUser' => User::count(),
            'totalRuangan' => 15,
            'totalBooking' => 42,
            'ruanganTersedia' => 8,
        ]);
    }
}
