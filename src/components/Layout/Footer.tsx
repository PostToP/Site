import {EXTENSION_URL} from "@/utils/links";

export default function Footer() {
    return (
        <footer className="page-column mt-20 flex flex-wrap justify-between gap-2 border-t border-border pt-7 pb-8 text-[13px] text-text-secondary">
            <span>PostToP</span>
            <a href={EXTENSION_URL} target="_blank" rel="noopener noreferrer" className="hover:text-text">
                Source on GitHub · Chrome and Firefox
            </a>
        </footer>
    );
}
