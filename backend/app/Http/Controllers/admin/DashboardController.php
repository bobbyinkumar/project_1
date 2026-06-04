<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use OpenApi\Attributes as OA;

class DashboardController extends Controller
{
    #[OA\Get(
        path: '/api/admin/dashboard',
        summary: 'Get admin dashboard data',
        tags: ['Admin'],
        security: [['bearerAuth' => []]],
        responses: [new OA\Response(response: 200, description: 'Dashboard data returned successfully')]
    )]
    public function index()
    {
        return response()->json([
            'status' => true,
            'message' => 'Welcome to the admin dashboard',
        ]);
    }
}
