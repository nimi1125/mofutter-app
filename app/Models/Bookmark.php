<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Bookmark extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'user_id',
        'post_id',
        'created_at',
        'updated_at',
    ];

        public function user()
    {
        return $this->belongsTo(User::class);
    }

        public function post()
    {
        return $this->belongsTo(Post::class);
    }
}
