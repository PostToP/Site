import {cn} from "clsx-for-tailwind";

export default function Card({children, className}: {children: React.ReactNode; className?: string}) {
    return <div className={cn("min-h-0 min-w-0 flex-1 rounded-[22px] bg-surface p-5", className)}>{children}</div>;
}
