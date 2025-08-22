<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Models\Post;
use Illuminate\Http\Request;


class BookmarkController extends Controller
{
    public function index()
    {
        $posts = Auth::user()
            ->bookmarks()
            ->with('user')
            ->latest('id')
            ->get()
            ->map(function ($post) {
                $post->is_bookmarked = true;
                return $post;
            });
    
        return Inertia::render('Bookmark', [
            'posts' => $posts,
        ]);
    }
    
    

    public function toggle(Post $post)
    {
        $user = auth()->user();
    
        if ($user->bookmarks()->where('post_id', $post->id)->exists()) {
            $user->bookmarks()->detach($post->id);
            \Log::debug('Bookmark detached');
        } else {
            $user->bookmarks()->attach($post->id);
            \Log::debug('Bookmark attached');
        }
    
        return back();
    }
    

}
