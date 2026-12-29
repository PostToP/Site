"use client";

import Link from "next/link";
import {useContext, useEffect, useState} from "react";
import {AuthContext} from "@/context/AuthContext";
import {buildProfilePath} from "@/utils/links";

export default function UserDropdownMenu() {
    const authContext = useContext(AuthContext);
    const [isOpen, setIsOpen] = useState(false);

    const dropdownElements = [
        {
            label: "Profile",
            icon: null,
            href: buildProfilePath(authContext.user?.handle ?? ""),
        },
        {
            label: "Settings",
            icon: null,
            href: "/settings",
        },
        authContext.user?.role === "Admin"
            ? {
                  label: "Admin Dashboard",
                  icon: null,
                  href: "/admin",
              }
            : null,
        {
            label: "Logout",
            icon: null,
            onClick: () => {
                authContext.logout();
            },
        },
    ];

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (!target.closest("#options-menu")) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    // The session is read from storage after hydration; until then neither the menu nor the sign-up links show
    if (authContext.loading) return null;

    return (
        <div>
            {authContext.user ? (
                <div className="flex items-center gap-0">
                    <div className="relative inline-block text-left">
                        <div>
                            <button
                                type="button"
                                className="inline-flex h-11 cursor-pointer items-center justify-center gap-1 rounded-xl px-2 font-medium hover:bg-white/5"
                                id="options-menu"
                                aria-expanded={isOpen}
                                aria-haspopup="true"
                                onClick={() => setIsOpen(!isOpen)}>
                                <p>{authContext.user.username}</p>
                                <svg
                                    className="size-5 text-text-secondary"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    aria-hidden="true">
                                    <title>Toggle dropdown</title>
                                    <path
                                        fillRule="evenodd"
                                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.584l3.71-4.354a.75.75 0 111.14.976l-4.25 5a.75.75 0 01-1.14 0l-4.25-5a.75.75 0 01.02-1.06z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </button>
                        </div>

                        {isOpen && (
                            <div className="menu-enter absolute right-0 z-20 mt-2 w-56 rounded-2xl border border-border bg-surface p-1.5 shadow-[0_24px_60px_oklch(0_0_0/0.55)]">
                                <div
                                    className="flex flex-col"
                                    role="menu"
                                    aria-orientation="vertical"
                                    aria-labelledby="options-menu"
                                    id="options-menu">
                                    {dropdownElements
                                        .filter(i => i !== null)
                                        .map((element, index) =>
                                            element.href ? (
                                                <Link
                                                    key={`link-${index}`}
                                                    href={element.href}
                                                    className="block rounded-[10px] px-3 py-2.5 text-sm hover:bg-white/5"
                                                    onClick={() => setIsOpen(false)}
                                                    role="menuitem">
                                                    {element.icon && <span className="mr-2">{element.icon}</span>}
                                                    {element.label}
                                                </Link>
                                            ) : (
                                                <button
                                                    key={`button-${index}`}
                                                    type="button"
                                                    onClick={() => {
                                                        element.onClick?.();
                                                        setIsOpen(false);
                                                    }}
                                                    className="block w-full cursor-pointer rounded-[10px] px-3 py-2.5 text-left text-sm hover:bg-white/5"
                                                    role="menuitem">
                                                    {element.icon && <span className="mr-2">{element.icon}</span>}
                                                    {element.label}
                                                </button>
                                            ),
                                        )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            ) : (
                <div className="flex items-center gap-6">
                    <Link href="/auth?mode=login" className="hover:text-text-secondary">
                        Log in
                    </Link>
                    <Link href="/auth" className="button-primary">
                        Create account
                    </Link>
                </div>
            )}
        </div>
    );
}
