<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LessonCompletion extends Model
{
    protected $table = 'lessoncompletion';

    protected $fillable = [
        'lessonId',
        'userId',
        'completedDate'
    ];

    public $timestamps = false;
}
