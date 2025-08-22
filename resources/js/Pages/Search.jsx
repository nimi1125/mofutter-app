import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import LeftNavLayout from '@/Layouts/LeftNavLayout';
import { Head, router } from '@inertiajs/react';
import PostLayout from '@/Layouts/PostLayout';
import { useState } from 'react';

export default function Search({ posts, searched }) {
    const [keyword, setKeyword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!keyword.trim()){
            return;
        }
        router.get('/search', { post: keyword });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Search" />
            <div className="mt-6">
                <div className='flex'>
                    <section className='p-2 w-1/4'>
                        <LeftNavLayout />
                    </section>
                    <section className='p-2 w-3/4 bg-white rounded-lg'>
                        <div className='mt-5 p-2'>
                            <form onSubmit={handleSubmit}>
                                <input 
                                    type="text" 
                                    value={keyword}
                                    onChange={(e) => setKeyword(e.target.value)}
                                    className='border rounded-lg w-1/2 mr-2 p-1'
                                    placeholder="キーワードを入力"
                                />
                                <button 
                                    type="submit"
                                    className="bg-blue-500 text-white px-3 py-1 rounded"
                                >
                                    検索
                                </button>
                            </form>
                        </div>
                        <hr className='mt-5'/>
                        {searched ? (
                            posts.length > 0 ? (
                                <>
                                    <h3 className='mt-5'>検索結果</h3>
                                    {posts.map((post) => (
                                        <PostLayout key={post.id} post={post} />
                                    ))}
                                </>
                            ) : (
                                <>
                                    <h3 className='mt-5'>検索結果</h3>
                                    <p className="mt-3 text-gray-500">該当する投稿はありません。</p>
                                </>
                            )
                        ) : (
                            <>
                                <h3>最新の投稿</h3>
                                {posts.map((post) => (
                                    <PostLayout key={post.id} post={post} />
                                ))}
                            </>
                        )}
                    </section>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
