import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import LeftNavLayout from '@/Layouts/LeftNavLayout';
import PostLayout from '@/Layouts/PostLayout';
import { Head, usePage } from '@inertiajs/react';

export default function Account({ users,isOwnPage }) {
    const { posts,bookmarks } = usePage().props;
    return (
        <div>
        <AuthenticatedLayout>
            <Head title="Account" />
            <div className="mt-6">
                <div className='flex'>
                    <section className='p-2 w-1/4'>
                        <LeftNavLayout></LeftNavLayout>
                    </section>
                    <section className='p-2 w-3/4'>
                        <article className='bg-white rounded-lg'>
                            <div className='bg-green-50 px-4 py-8 rounded-t-lg'>
                                <div className='flex flex-col items-center'>
                                    <div className='mt-5 bg-color02 w-24 h-24 rounded-full'>

                                    </div>
                                    <div className='mt-2 text-center'>
                                        <p className='text-2xl'>{users.user_name}</p>
                                        <p className='text-lg text-[#85C5C1]'>@{users.display_name}</p>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <section  className='bg-white p-2 rounded-b-lg'>
                                {posts.map((post) => (
                                    <PostLayout key={post.id} post={post}/>
                                ))}
                                </section>
                            </div>
                        </article>
                    </section>
                </div>
            </div>
        </AuthenticatedLayout>
        </div>
        
    );
}
