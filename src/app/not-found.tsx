"use client";

import Link from "next/link";

export default function NotFoundPage() {
    return (
        <div className="page-column flex flex-col items-start gap-1.5 pt-20">
            <h1 className="text-[40px] leading-tight font-semibold tracking-[-0.04em]">Page not found</h1>
            <p className="text-text-secondary">The page you are looking for does not exist.</p>
            <Link href="/" className="button-secondary mt-7">
                Go to the home page
            </Link>
        </div>
    );
}
