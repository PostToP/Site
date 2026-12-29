import {useEffect, useState} from "react";
import type {CurrentTrack} from "@/hooks/useCurrentlyListening";
import formatNER from "@/utils/NER";
import CoverSquare from "../Misc/CoverSquare";
import LiveDot from "../Misc/LiveDot";
import ProgressBar from "../Misc/ProgressBar";

export default function NowPlayingBar({
    currentTrack,
    anchor,
}: {
    currentTrack: CurrentTrack | null;
    anchor: HTMLElement | null;
}) {
    const [isAnchorAbove, setIsAnchorAbove] = useState(false);

    useEffect(() => {
        if (!anchor) return;
        const observer = new IntersectionObserver(([entry]) => {
            setIsAnchorAbove(!entry.isIntersecting && entry.boundingClientRect.top < 0);
        });
        observer.observe(anchor);
        return () => observer.disconnect();
    }, [anchor]);

    if (!currentTrack) return null;

    const {title, subtitle} = formatNER(
        currentTrack.video.NER,
        currentTrack.video.title,
        currentTrack.video.artist.name,
    );

    return (
        <div
            aria-hidden={!isAnchorAbove}
            className={`tint fixed [view-transition-name:now-playing-bar] bottom-5 left-1/2 z-40 grid w-[calc(100%-32px)] max-w-[880px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-[18px] border border-white/10 py-2.5 pr-3.5 pl-2.5 shadow-[0_24px_60px_oklch(0_0_0/0.55)] transition-[opacity,translate] duration-200 ease-out sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.2fr)_auto] ${isAnchorAbove ? "-translate-x-1/2 opacity-100" : "pointer-events-none -translate-x-1/2 translate-y-4 opacity-0"}`}>
            <CoverSquare yt_id={currentTrack.video.watchID} className="size-12 rounded-[8px]" />
            <div className="flex min-w-0 flex-col gap-0.5">
                <b className="truncate leading-tight font-semibold">{title}</b>
                <span className="truncate text-[13px] text-text-secondary">{subtitle}</span>
            </div>
            <ProgressBar
                className="hidden sm:block [&>div:last-child]:mt-1"
                barClassName="tint-progress"
                positionSeconds={currentTrack.position_seconds}
                durationSeconds={currentTrack.video.duration}
            />
            <span className="flex items-center gap-2 text-[13px] whitespace-nowrap">
                {currentTrack.is_running && <LiveDot />}
                {currentTrack.is_running ? "Listening now" : "Paused"}
            </span>
        </div>
    );
}
