import {cn} from "clsx-for-tailwind";
import ExampleCoverArt, {type ExampleCover} from "../Landing/ExampleCoverArt";

export default function ExampleCoverCard({
    cover,
    label,
    title,
    subtitle,
    className,
}: {
    cover: ExampleCover;
    label: React.ReactNode;
    title: string;
    subtitle?: string;
    className?: string;
}) {
    return (
        <div
            className={cn(
                "relative isolate flex flex-col justify-between overflow-hidden rounded-[26px] p-5",
                className,
            )}>
            <ExampleCoverArt cover={cover} className="absolute inset-0 -z-20 size-full" />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg_in_oklab,oklch(0_0_0/0.7),transparent_34%,transparent_45%,oklch(0_0_0/0.82))]" />
            <span className="flex items-center gap-2 text-[13px] font-semibold [text-shadow:0_1px_10px_oklch(0_0_0/0.9)]">
                {label}
            </span>
            <div className="flex flex-col gap-1">
                <h3 className="text-[36px] leading-none font-bold tracking-[-0.045em]">{title}</h3>
                {subtitle && <span className="text-sm leading-tight">{subtitle}</span>}
            </div>
        </div>
    );
}
