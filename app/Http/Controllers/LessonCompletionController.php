<?php

namespace App\Http\Controllers;

use App\Models\LessonCompletion;
use Illuminate\Http\Request;

class LessonCompletionController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'lessonId' => 'required|exists:lessons,id'
        ]);

        $completion = LessonCompletion::firstOrCreate(
            [
                'lessonId' => $request->lessonId,
                'userId' => auth()->id(),
            ],
            [
                'completedDate' => now(),
            ]
        );

        return response()->json([
            'message' => 'Lesson marked as completed',
            'data' => $completion
        ], 201);
    }

    public function index()
    {
        return LessonCompletion::all();
    }

    public function show($id)
    {
        return LessonCompletion::findOrFail($id);
    }

    public function destroy($id)
    {
        LessonCompletion::findOrFail($id)->delete();

        return response()->json([
            'message' => 'Deleted successfully'
        ]);
    }
}
