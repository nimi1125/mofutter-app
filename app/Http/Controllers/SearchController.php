<?php

namespace App\Http\Controllers;

use App\Http\Requests\SearchRequest;
use Illuminate\Http\Request;
use App\Models\Post;
use Inertia\Inertia;

class SearchController extends Controller
{
    public function index(SearchRequest $request)
    {

        $search_post = $request->query("post");

        //　初期表示　※検索前

        if($search_post === null){
            $posts = Post::with('user')
                ->withExists(['bookmarks as is_bookmarked' => function ($query) {
                    $query->where('user_id', auth()->id());
                }])
                ->latest()
                ->take(3) //最新3件のみ表示
                ->get();

            return Inertia::render('Search', [
                "posts" => $posts,
                "searched" => false,
            ]);
        }
    
        // 空検索
        if ($search_post === '') {
            return Inertia::render('Search', [
                "posts" => [],
                "searched" => true,
            ]);
        }

        // 検索あり
        $posts = Post::with('user')
            ->withExists(['bookmarks as is_bookmarked' => function ($query) {
                $query->where('user_id', auth()->id());
            }])
            ->latest()
            ->when($search_post, fn($q, $search_post) => 
                $q->where('content', 'like', "%{$search_post}%")
            )
            ->get();

        return Inertia::render('Search', [
            "posts" => $posts,
            "searched" => true,
        ]);
    }
}
