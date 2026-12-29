"use client";

import Link from "next/link";

export default function ErrorPage() {
    return (
        <div className="page-column flex flex-col items-start gap-1.5 pt-20">
            <h1 className="text-[40px] leading-tight font-semibold tracking-[-0.04em]">Something went wrong</h1>
            <p className="text-text-secondary">Try refreshing the page or come back later.</p>
            <Link href="/" className="button-secondary mt-7">
                Go to the home page
            </Link>
        </div>
    );
}
