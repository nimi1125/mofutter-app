import { Link } from '@inertiajs/react';

export default function LeftNavLink({
    active = false,
    className = '',
    children,
    ...props
}) {
    return (
        <Link
            {...props}
            className={`font-semibold border-b-2 border-b-[#85C5C1] text-md px-2 py-4 block hover:text-white hover:bg-[#85C5C1] ${
                active
                    ? 'bg-[#85C5C1] text-white'
                    : ''
            } ${className}`}
        >
            {children}
        </Link>
    );
}