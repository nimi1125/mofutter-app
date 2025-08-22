import LeftNavLink from '@/Components/LeftNavLink';
import { usePage } from '@inertiajs/react';

export default function LeftNavLayout() {
    const { auth } = usePage().props;
    const user = auth.user;
    return (
        <div className="flex min-h-screen flex-col sm:pt-0">
            <nav>
                <ul>
                    <li>
                        <LeftNavLink href={route('home')}>
                            ホーム
                        </LeftNavLink>
                    </li>
                    <li>
                        <LeftNavLink href={route('search.index')}>
                            検索
                        </LeftNavLink>
                    </li>
                    <li>
                        <LeftNavLink href={route('bookmark.index')}>
                            ブックマーク
                        </LeftNavLink>
                    </li>
                    <li>
                        <LeftNavLink href={route('user.show', { user: auth.user.display_name })}>
                            プロフィール
                        </LeftNavLink>
                    </li>
                </ul>
            </nav>
        </div>
    );
}
