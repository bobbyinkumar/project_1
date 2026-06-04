<?php

namespace App\Http\Controllers;

use App\Models\User;
use OpenApi\Attributes as OA;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class AuthenticationController extends Controller
{
    #[OA\Post(
        path: '/api/authenticate',
        summary: 'Authenticate a user',
        tags: ['Authentication'],
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(
                required: ['email', 'password'],
                properties: [
                    new OA\Property(property: 'email', type: 'string', format: 'email', example: 'admin@example.com'),
                    new OA\Property(property: 'password', type: 'string', example: 'password'),
                ]
            )
        ),
        responses: [
            new OA\Response(response: 200, description: 'Authenticated successfully'),
            new OA\Response(response: 422, description: 'Validation errors'),
        ]
    )]
    public function authenticate()
    {


        $validator = Validator::make(request()->all(), [
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors()
            ], 422);
        } else {

            $credentials = request()->only('email', 'password');
            if (Auth::attempt($credentials)) {

                $user = User::find(auth::user()->id);
                $token = $user->createToken('auth_token')->plainTextToken;


                return response()->json([
                    'status' => true,
                    'message' => 'User authenticated successfully',
                    'access_token' => $token,
                    'token_type' => 'Bearer',
                    'id' => $user->id,
                ]);
            } else {
                return response()->json([
                    'status' => false,
                    'message' => 'Invalid email or password',
                ]);
            }
        }
    }

    #[OA\Get(
        path: '/api/logout',
        summary: 'Logout the authenticated user',
        tags: ['Authentication'],
        security: [['bearerAuth' => []]],
        responses: [new OA\Response(response: 200, description: 'Logged out successfully')]
    )]
    #[OA\Post(
        path: '/api/logout',
        summary: 'Logout the authenticated user',
        tags: ['Authentication'],
        security: [['bearerAuth' => []]],
        responses: [new OA\Response(response: 200, description: 'Logged out successfully')]
    )]
    public function logout(Request $request)
    {
        $user = $request->user();
        $currentToken = $user?->currentAccessToken();

        if ($currentToken) {
            $currentToken->delete();
        } elseif ($user) {
            $user->tokens()->delete();
        }


        return response()->json([
            'status' => true,
            'message' => 'User logged out successfully',
        ], 200);
    }
}
