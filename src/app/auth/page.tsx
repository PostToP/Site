"use client";

import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {Suspense} from "react";
import ExampleCoverCard from "@/components/Card/ExampleCoverCard";
import LoginForm from "@/components/Form/LoginForm";
import RegisterForm from "@/components/Form/RegisterForm";
import type {ExampleCover} from "@/components/Landing/ExampleCoverArt";

const EXAMPLE_COVER: ExampleCover = "afterglow";

export default function Page() {
    return (
        <Suspense>
            <AuthPage />
        </Suspense>
    );
}

function AuthPage() {
    const isLogin = useSearchParams().get("mode") === "login";

    return (
        <section className="page-column grid grid-cols-1 items-center gap-14 pt-14 md:grid-cols-[minmax(0,1fr)_360px]">
            <div>
                <h1 className="text-[40px] leading-tight font-semibold tracking-[-0.04em]">
                    {isLogin ? "Log in to PostToP" : "Create your profile"}
                </h1>
                <p className="mt-1.5 text-text-secondary">One account for the extension and your public profile.</p>

                <div className="mt-7">{isLogin ? <LoginForm /> : <RegisterForm />}</div>

                <p className="mt-4 text-sm text-text-secondary">
                    {isLogin ? "New to PostToP? " : "Already have an account? "}
                    <Link
                        href={isLogin ? "/auth" : "/auth?mode=login"}
                        className="font-semibold text-accent-primary underline-offset-4 hover:underline">
                        {isLogin ? "Create an account" : "Log in"}
                    </Link>
                </p>
            </div>

            <ExampleCoverCard
                cover={EXAMPLE_COVER}
                label="Your profile"
                title="Live from the first song"
                subtitle="Install the extension, press play."
                className="hidden h-[440px] md:flex"
            />
        </section>
    );
}
