import SkeletonBlock from "@/components/Misc/SkeletonBlock";
import {ReelSkeleton} from "@/components/Showcase/TopMusicShowcase";

// Mirrors the profile's identity row, hero, stats and top tracks, so nothing jumps when the data arrives
export default function ProfileSkeleton() {
    return (
        <div className="page-column" role="status" aria-label="Loading profile">
            <div className="mt-2 mb-7 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                    <SkeletonBlock className="size-14 rounded-full" />
                    <div className="flex flex-col gap-2">
                        <SkeletonBlock className="h-7 w-40" />
                        <SkeletonBlock className="h-3.5 w-52" />
                    </div>
                </div>
                <div className="ml-auto flex flex-wrap justify-end gap-2">
                    <SkeletonBlock className="h-11 w-[300px] max-w-full rounded-xl" />
                    <SkeletonBlock className="h-[42px] w-[84px] rounded-xl" />
                </div>
            </div>

            <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-[240px_minmax(0,1fr)]">
                <SkeletonBlock className="size-60 justify-self-center rounded-[22px] sm:justify-self-auto" />
                <div className="flex flex-col gap-3">
                    <SkeletonBlock className="h-3.5 w-28" />
                    <SkeletonBlock className="h-11 w-3/4" />
                    <SkeletonBlock className="h-5 w-40" />
                    <SkeletonBlock className="mt-4 h-1.5 w-full rounded-full" />
                </div>
            </div>

            <div className="mt-9 grid grid-cols-3 gap-6">
                <SkeletonBlock className="h-12" />
                <SkeletonBlock className="h-12" />
                <SkeletonBlock className="h-12" />
            </div>

            <SkeletonBlock className="mt-14 mb-5 h-7 w-36" />
            <ReelSkeleton />
        </div>
    );
}
