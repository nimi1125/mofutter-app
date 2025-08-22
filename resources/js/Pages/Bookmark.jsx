import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import LeftNavLayout from '@/Layouts/LeftNavLayout';
import PostLayout from '@/Layouts/PostLayout';
import { Head,usePage } from '@inertiajs/react';

export default function Bookmark() {
    const { posts } = usePage().props;

    return (
        <div>
        <AuthenticatedLayout>
            <Head title="Bookmark" />
            <div className="mt-6">
                <div className='flex'>
                    <section className='p-2 w-1/4'>
                        <LeftNavLayout></LeftNavLayout>
                    </section>
                    <section className='p-2 w-3/4 bg-white rounded-lg'>
                    {posts.map((post) => (
                        <PostLayout key={post.id} post={post} />
                    ))}
                    </section>
                </div>
            </div>
        </AuthenticatedLayout>
        </div>
        
    );
}
