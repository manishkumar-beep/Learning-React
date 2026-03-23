<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Task;

class TaskController extends Controller
{
    public function store(Request $request)
{
    return Task::create([
        'title' => $request->title,        
        'status' => 'not_started',
        'assigned_to' => $request->assigned_to
    ]);
}

public function index()
{
    return Task::all();
}
}
