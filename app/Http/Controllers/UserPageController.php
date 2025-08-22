<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\User;
use App\Models\Post;
use Illuminate\Support\Facades\Auth;

class UserPageController extends Controller
{
    public function index()
    {
        $posts = Post::with('user')
        ->withExists(['bookmarks as is_bookmarked' => function ($query) {
            $query->where('user_id', auth()->id());
        }])
        ->latest()
        ->get();

        return Inertia::render('Home', [
            'posts' => $posts,
            'auth' => [
                'user' => auth()->user(),
            ],
        ]);
    }

    public function show(User $user)
    {
        $isOwnPage = Auth::check() && Auth::id() === $user->id;
    
        $posts = Post::with('user')
            ->withExists(['bookmarks as is_bookmarked' => function ($query) {
                $query->where('user_id', Auth::id());
            }])
            ->where('user_id', $user->id)
            ->latest('id')
            ->get();
    
        return Inertia::render('Account', [
            'users' => $user,
            'isOwnPage' => $isOwnPage,
            'posts' => $posts,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'content' => 'required|string|max:140',
        ]);
    
        Post::create([
            'user_id' => auth()->id(),
            'content' => $validated['content'],
        ]);
    
        return redirect()->route('home');
    }

    public function destroy(string $postId)
    {
        $post = Post::find($postId);
    
        if (!$post) {
            return redirect()
                ->route('home')
                ->withErrors(['ポストが見つかりませんでした。']);
        }
    
        $post->delete();
    
        return redirect()
            ->route('home')
            ->with('deleteMessage', 'ポストを削除しました。');
    }
}
