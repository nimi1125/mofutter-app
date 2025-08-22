import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth }) {

    return (
        <>
            <Head title="Welcome" />
            <div className="bg-color01">
                <div className="relative flex h-full flex-col items-center justify-center selection:bg-[#85C5C1] selection:text-white">
                    <div className="relative w-full max-w-2xl px-6 lg:max-w-7xl">
                        <header className="grid grid-cols-2 items-center gap-2 py-10">
                            <div className=''>
                                <h1 className='font-bold text-2xl'>mofutter</h1>
                            </div>
                            <nav className="-mx-3 flex justify-end">
                                {auth.user ? (
                                    <Link
                                        href={route('home')}
                                        className="rounded-md px-3 py-2 ring-1 ring-transparent transition hover:text-black/50 focus:outline-none focus-visible:ring-[#85C5C1]"
                                    >
                                        Home
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route('login')}
                                            className="rounded-md px-3 py-2 ring-1 ring-transparent transition hover:text-black/50 focus:outline-none focus-visible:ring-[#85C5C1]"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            className="rounded-md px-3 py-2 ring-1 ring-transparent transition hover:text-black/50 focus:outline-none focus-visible:ring-[#85C5C1]"
                                        >
                                            Register
                                        </Link>
                                    </>
                                )}
                            </nav>
                        </header>

                        <main className="mt-6">
                            <div>
                                <dl>
                                    <dt className='font-bold text-2xl text-center'>ぬい活専用SNS</dt>
                                    <dd className='mt-5 text-center'>あなたの大事なぬいぐるみと出かけた記録をしたり、<br />作ってあげた洋服を投稿したり・・・<br />素敵なぬいぐるみとの生活を投稿してみませんか？</dd>
                                </dl>
                            </div>
                            <div className='flex justify-center mt-5'>
                                <div>
                                    <Link
                                        href={route('login')}
                                        className="text-white text-bold text-center bg-[#85C5C1] py-2 px-4 rounded-2xl"
                                    >
                                        ログイン
                                    </Link>
                                </div>
                                <div className='ml-4'>
                                    <Link
                                        href={route('register')}
                                        className="text-white text-bold text-center bg-[#85C5C1] py-2 px-4 rounded-2xl"
                                    >
                                        アカウント作成
                                    </Link>
                                </div>
                            </div>
                        </main>

                        <footer className="py-16 text-center text-sm text-black dark:text-black/70">
                            mofutter©2025
                        </footer>
                    </div>
                </div>
            </div>
        </>
    );
}
