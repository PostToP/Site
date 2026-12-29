import Link from "next/link";
import {EXTENSION_URL} from "@/utils/links";
import LogoSVG from "../Misc/LogoSvg";
import UserDropdownMenu from "../Misc/UserDropdownMenu";

export default function Navbar() {
    return (
        <header className="page-column relative z-10 flex h-[84px] items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5 text-[17px] font-semibold hover:opacity-80">
                <LogoSVG className="size-[26px] text-accent-primary" />
                PostToP
            </Link>
            <nav className="flex items-center gap-6 text-sm">
                <a
                    href={EXTENSION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden hover:text-text-secondary sm:block">
                    Extension
                </a>
                <UserDropdownMenu />
            </nav>
        </header>
    );
}
