import {useEffect, useRef, useState} from "react";
import UserBackend from "@/utils/Backend/UserBackend";
import {convertDateRangeToFilters, type DateRange, type RangeId} from "@/utils/DateRange";
import formatNER from "@/utils/NER";
import type {ListenedMusic} from "../Card/MusicCard";
import CoverSquare from "../Misc/CoverSquare";
import SectionHeader from "../Misc/SectionHeader";
import SkeletonBlock from "../Misc/SkeletonBlock";
import TopMusicModal from "../Modal/TopMusicModal";

const REEL_CARD_WITH_GAP_PX = 176;
const CARDS_PER_SCROLL = 3;

export default function TopMusicShowcase({
    user_handle,
    dateRange,
    rangeId,
}: {
    user_handle: string;
    dateRange: DateRange;
    rangeId: RangeId;
}) {
    const [topMusic, setTopMusic] = useState<ListenedMusic[] | null>(null);
    const [scrollEdges, setScrollEdges] = useState({isAtStart: true, isAtEnd: true});
    const reelRef = useRef<HTMLOListElement>(null);
    const modalRef = useRef<any>(null);

    useEffect(() => {
        async function fetchTopMusic() {
            const response = await UserBackend.getUserTopMusic(user_handle, convertDateRangeToFilters(dateRange));
            if (!response.ok) {
                console.error("Failed to fetch top music:", response.error);
                return;
            }
            setTopMusic(response.data);
        }
        fetchTopMusic();
    }, [user_handle, dateRange]);

    useEffect(() => {
        if (reelRef.current && topMusic && topMusic.length > 0) setScrollEdges(measureScrollEdges(reelRef.current));
    }, [topMusic]);

    function scrollReel(direction: 1 | -1) {
        reelRef.current?.scrollBy({left: direction * REEL_CARD_WITH_GAP_PX * CARDS_PER_SCROLL, behavior: "smooth"});
    }

    return (
        <section>
            <SectionHeader title="Top tracks">
                <button
                    type="button"
                    className="-my-3 cursor-pointer py-3 hover:text-text"
                    onClick={() => modalRef.current.open()}>
                    See all
                </button>
                <span className="hidden gap-1.5 sm:flex">
                    <ReelArrow
                        label="Previous"
                        isDisabled={scrollEdges.isAtStart}
                        onClick={() => scrollReel(-1)}
                        path="M15 18l-6-6 6-6"
                    />
                    <ReelArrow
                        label="Next"
                        isDisabled={scrollEdges.isAtEnd}
                        onClick={() => scrollReel(1)}
                        path="M9 18l6-6-6-6"
                    />
                </span>
            </SectionHeader>

            {topMusic === null && <ReelSkeleton />}
            {topMusic?.length === 0 && <p className="text-text-secondary">No plays in this period yet.</p>}
            {topMusic && topMusic.length > 0 && (
                <ol
                    ref={reelRef}
                    onScroll={event => setScrollEdges(measureScrollEdges(event.currentTarget))}
                    className="grid auto-cols-[160px] grid-flow-col gap-4 overflow-x-auto [scrollbar-width:none] [mask-image:linear-gradient(90deg,#000_84%,transparent)]">
                    {topMusic.map((music, index) => (
                        <ReelTrack key={music.yt_id} music={music} rank={index + 1} />
                    ))}
                </ol>
            )}
            <TopMusicModal ref={modalRef} userId={user_handle} initialRangeId={rangeId} />
        </section>
    );
}

function measureScrollEdges(reel: HTMLElement) {
    return {
        isAtStart: reel.scrollLeft <= 0,
        isAtEnd: reel.scrollLeft + reel.clientWidth >= reel.scrollWidth - 1,
    };
}

function ReelTrack({music, rank}: {music: ListenedMusic; rank: number}) {
    const {title, subtitle} = formatNER(music.NER, music.video_title, music.channel.name);

    return (
        <li className="min-w-0">
            <a
                href={`https://www.youtube.com/watch?v=${music.yt_id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group/cover block">
                <div className="relative">
                    <CoverSquare yt_id={music.yt_id} className="aspect-square w-full rounded-2xl" />
                    <span className="absolute bottom-1 left-2.5 text-[44px] leading-none font-bold tracking-[-0.04em] [text-shadow:0_2px_16px_oklch(0_0_0/0.6)]">
                        {rank}
                    </span>
                </div>
                <div className="mt-2.5 flex min-w-0 flex-col gap-0.5">
                    <b className="truncate leading-tight font-semibold">{title}</b>
                    <span className="truncate text-[13px] text-text-secondary">
                        {subtitle} · {Number(music.listen_count).toLocaleString()} plays
                    </span>
                </div>
            </a>
        </li>
    );
}

function ReelArrow({
    label,
    isDisabled,
    onClick,
    path,
}: {
    label: string;
    isDisabled: boolean;
    onClick: () => void;
    path: string;
}) {
    return (
        <button
            type="button"
            aria-label={label}
            disabled={isDisabled}
            onClick={onClick}
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-white/8 text-text enabled:hover:bg-white/14 disabled:cursor-default disabled:text-white/30">
            <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true">
                <path d={path} />
            </svg>
        </button>
    );
}

const REEL_PLACEHOLDER_IDS = Array.from({length: 5}, (_, index) => `reel-placeholder-${index}`);

export function ReelSkeleton() {
    return (
        <div aria-hidden="true" className="grid auto-cols-[160px] grid-flow-col gap-4 overflow-hidden">
            {REEL_PLACEHOLDER_IDS.map(placeholderId => (
                <div key={placeholderId} className="flex flex-col gap-2.5">
                    <SkeletonBlock className="aspect-square w-full rounded-2xl" />
                    <SkeletonBlock className="h-4 w-3/4" />
                    <SkeletonBlock className="h-3 w-1/2" />
                </div>
            ))}
        </div>
    );
}
