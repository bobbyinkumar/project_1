<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Intervention\Image\ImageManager;
use App\Models\TempImage;

class TempImageController extends Controller
{
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'image' => 'required|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $image = $request->file('image');

        if (!$image->isValid()) {
            return response()->json([
                'status' => false,
                'message' => 'Invalid image upload'
            ], 400);
        }

        $name = time() . '_' . $image->getClientOriginalName();

        // ensure directory exists
        Storage::disk('public')->makeDirectory('uploads/temp');

        // resize and save image using Intervention Image (GD driver)
        $manager = new ImageManager(\Intervention\Image\Drivers\Gd\Driver::class);
        $img = $manager->make($image->getPathname())
            ->resize(1200, null, function ($constraint) {
                $constraint->aspectRatio();
                $constraint->upsize();
            });

        $savePath = storage_path('app/public/uploads/temp/' . $name);
        $img->save($savePath);

        $path = 'uploads/temp/' . $name;

        $tempImage = TempImage::create([
            'name' => $name,
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Image uploaded successfully',
            'data' => [
                'id' => $tempImage->id,
                'name' => $name,
                'url' => asset('storage/' . $path),
            ]
        ], 200);
    }
}
