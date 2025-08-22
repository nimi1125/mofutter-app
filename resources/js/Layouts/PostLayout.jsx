import { usePage } from '@inertiajs/react';
import BookmarkButton from '@/Components/BookmarkButton';
import { Link } from '@inertiajs/react';
import { router } from "@inertiajs/react";

export default function PostLayout({ post }) {
    const { auth } = usePage().props;
    const user = auth.user;

    const handleDelete = (postId) => {
        if (confirm('本当にこのポストを削除しますか？')) {
            router.delete(route('user.destroy', { postId })); 
        }
    };

    return (
        <article className='p-4 border-b-2'>
            <div className='flex items-center'>
                <div className='bg-color02 w-12 h-12 rounded-full'>

                </div>
                <div className='ml-2'>
                    <Link href={route('user.show', { user: post.user?.display_name })}>
                        <p className='text-lg'>{post.user?.user_name}</p>
                        <p className='text-sm text-[#85C5C1]'>@{post.user?.display_name}</p>
                    </Link>
                </div>
            </div>
            <div>
                <div className='mt-5'>
                    <p>{post.content}</p>
                </div>
                {/* <div className='h-[300px] bg-[#85C5C1] mt-5'>

                </div> */}
            </div>
            <div className='flex justify-between'>
                <BookmarkButton 
                    key={post.id}
                    postId={post.id}
                    initialBookmarked={post.is_bookmarked}
                />
                <button onClick={() => handleDelete(post.id)} style={{ cursor: 'pointer' }}>
                    削除
                </button>
            </div>
        </article>
    );
}
