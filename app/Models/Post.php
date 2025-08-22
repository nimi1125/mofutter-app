<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Post extends Model
{

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'user_id',
        'content',
    ];

    public function user()
    {
        return $this->belongsTo(\App\Models\User::class);
    }

    public function bookmarks()
    {
        return $this->belongsToMany(User::class, 'bookmarks')
            ->withTimestamps();
    }
}
