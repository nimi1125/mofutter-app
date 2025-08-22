import { useState } from 'react';
import axios from 'axios';

export default function BookmarkButton({ postId, initialBookmarked }) {
    const [bookmarked, setBookmarked] = useState(initialBookmarked);
    const [loading, setLoading] = useState(false);

    const toggleBookmark = async () => {
        if (loading) return;
        setLoading(true);
        try {
            if (bookmarked) {
                await axios.post(`/bookmark/${postId}`);
                setBookmarked(false);
            } else {
                await axios.post(`/bookmark/${postId}`);
                setBookmarked(true);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            onClick={toggleBookmark}
            className={`px-3 py-1 text-2xl ${bookmarked ? 'text-yellow-400 text-white' : 'text-gray-300 text-black'}`}
        >
            {bookmarked ? '★' : '☆'}
        </button>
    );
}

