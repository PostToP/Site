import {cn} from "clsx-for-tailwind";

export default function SkeletonBlock({className}: {className: string}) {
    return <div aria-hidden="true" className={cn("rounded-lg bg-white/6 motion-safe:animate-pulse", className)} />;
}
