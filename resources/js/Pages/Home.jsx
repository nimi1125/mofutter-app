import TextInput from '@/Components/TextInput';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import LeftNavLayout from '@/Layouts/LeftNavLayout';
import PostLayout from '@/Layouts/PostLayout';
import { Head,usePage,useForm } from '@inertiajs/react';

export default function Home() {
    const { posts } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        content: '',
    });

    return (
        <div>
        <AuthenticatedLayout>
            <Head title="Home" />
            <div className="mt-6">
                <div className='flex'>
                    <section className='p-2 w-1/4'>
                        <LeftNavLayout></LeftNavLayout>
                    </section>
                    <section className='p-2 w-3/4 bg-white rounded-lg'>
                    <div className=''>
                        <form className="p-4" onSubmit={(e) => {
                            e.preventDefault();
                            post(route('user.store'));
                        }}>
                            <TextInput
                                id="content"
                                value={data.content}
                                onChange={(e) => setData('content', e.target.value)}
                                className="w-full"
                            />
                            {errors.content && <p className="text-red-500">{errors.content}</p>}
                            <div className='flex justify-end mt-4'>
                                <button 
                                    type="submit" 
                                    disabled={processing} 
                                    className="border-[#85C5C1] border-2 mr-2 text-white text-bold text-center bg-[#85C5C1] py-2 px-4 rounded-2xl hover:text-[#85C5C1] hover:bg-white"
                                    >
                                    ポストする
                                </button>
                            </div>
                        </form>
                    </div>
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
