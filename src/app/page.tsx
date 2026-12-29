"use client";

import Link from "next/link";
import {useContext, useEffect, useState} from "react";
import FeatureCards from "@/components/Landing/FeatureCards";
import HeroFan from "@/components/Landing/HeroFan";
import SiteNumbers from "@/components/Landing/SiteNumbers";
import SectionHeader from "@/components/Misc/SectionHeader";
import {AuthContext} from "@/context/AuthContext";
import ServerBackend, {type Data as ServerStats} from "@/utils/Backend/ServerBackend";
import {buildProfilePath, EXTENSION_URL} from "@/utils/links";

const STEPS = [
    {title: "Create an account", description: "Username, email and password."},
    {title: "Install the extension", description: "Chrome or Firefox."},
    {title: "Listen as usual", description: "Only music counts toward your stats."},
    {title: "Open your profile", description: "Ready to share."},
];

export default function Home() {
    const {user, loading} = useContext(AuthContext);
    const [isExtensionInstalled, setIsExtensionInstalled] = useState(false);
    const [serverStats, setServerStats] = useState<ServerStats | null>(null);

    useEffect(() => {
        async function fetchServerStats() {
            const response = await ServerBackend.getStats();
            if (!response.ok) {
                console.error("Failed to fetch server stats:", response.error);
                return;
            }
            setServerStats(response.data.data);
        }
        fetchServerStats();

        const handleExtensionPing = () => setIsExtensionInstalled(true);
        window.addEventListener("POSTTOP_INSTALLED", handleExtensionPing);
        return () => window.removeEventListener("POSTTOP_INSTALLED", handleExtensionPing);
    }, []);

    const isLoggedIn = !loading && !!user;
    const primaryAction = user
        ? {href: buildProfilePath(user.handle), label: "Open your profile"}
        : {href: "/auth", label: "Create an account"};
    // The session is read from storage after hydration; hiding the action until then avoids a sign-up flash
    const primaryActionVisibility = loading ? "invisible" : "";

    return (
        <div className="page-column">
            <div
                aria-hidden="true"
                className="marketing-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[900px]"
            />

            <section className="grid grid-cols-1 items-center gap-10 pt-10 md:grid-cols-[minmax(0,1fr)_400px]">
                <div>
                    <h1 className="text-[40px] leading-[1.02] sm:text-[48px] font-semibold tracking-[-0.045em] text-pretty">
                        The music you play on YouTube, live on your profile.
                    </h1>
                    <p className="mt-4 text-[17px] text-text-secondary">
                        PostToP follows what you play on YouTube and YouTube Music and turns it into a profile with top
                        tracks, artists and listening time.
                    </p>
                    <div className="mt-7 flex flex-wrap gap-2.5">
                        <Link href={primaryAction.href} className={`button-primary ${primaryActionVisibility}`}>
                            {primaryAction.label}
                        </Link>
                        {!isExtensionInstalled && (
                            <a
                                href={EXTENSION_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="button-secondary">
                                Get the extension
                            </a>
                        )}
                    </div>
                </div>
                <HeroFan />
            </section>

            <SectionHeader title="What you get" />
            <FeatureCards />

            <SiteNumbers stats={serverStats} />

            <SectionHeader title="How it works" />
            <ol className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-4">
                {STEPS.map((step, index) => (
                    <li
                        key={step.title}
                        className="flex min-w-0 flex-col gap-3.5 rounded-[22px] bg-surface px-[22px] py-5">
                        <span className="text-[40px] leading-none font-bold tracking-[-0.04em] text-accent-primary">
                            {index + 1}
                        </span>
                        <div className="flex flex-col gap-1.5">
                            <b className="leading-tight font-semibold">{step.title}</b>
                            <span className="text-[13px] text-text-secondary">{step.description}</span>
                        </div>
                    </li>
                ))}
            </ol>

            <section className="mt-[72px] flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-accent-primary p-7 sm:p-12 text-on-accent">
                <h2 className="text-[34px] leading-tight sm:text-[44px] font-semibold tracking-[-0.04em]">
                    {isLoggedIn ? "Your profile is live." : "Start your profile."}
                </h2>
                <Link
                    href={primaryAction.href}
                    className={`button-primary bg-on-accent text-accent-primary ${primaryActionVisibility}`}>
                    {primaryAction.label}
                </Link>
            </section>
        </div>
    );
}
