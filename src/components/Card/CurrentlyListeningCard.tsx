import type {CurrentTrack} from "@/hooks/useCurrentlyListening";
import {VideoStatus} from "@/hooks/useCurrentlyListening";
import {formatTimeAgo} from "@/utils/Date";
import formatNER from "@/utils/NER";
import CoverSquare from "../Misc/CoverSquare";
import LiveDot from "../Misc/LiveDot";
import ProgressBar from "../Misc/ProgressBar";
import {ThumbnailQuality} from "../Misc/YoutubeThumbnail";
import type {ListenedMusic} from "./ListenedCard";

export default function CurrentlyListeningCard({
    currentTrack,
    lastPlayed,
    anchorRef,
}: {
    currentTrack: CurrentTrack | null;
    lastPlayed: ListenedMusic | null;
    anchorRef: React.Ref<HTMLElement>;
}) {
    if (currentTrack) {
        const {title, subtitle} = formatNER(
            currentTrack.video.NER,
            currentTrack.video.title,
            currentTrack.video.artist.name,
        );
        return (
            <HeroLayout
                yt_id={currentTrack.video.watchID}
                title={title}
                artist={subtitle}
                anchorRef={anchorRef}
                eyebrow={
                    <span className="flex items-center gap-2 text-[13px] text-text-secondary">
                        {currentTrack.is_running && <LiveDot />}
                        {describePlaybackStatus(currentTrack.listeningData.status)}
                    </span>
                }>
                <ProgressBar
                    className="mt-6"
                    positionSeconds={currentTrack.position_seconds}
                    durationSeconds={currentTrack.video.duration}
                />
            </HeroLayout>
        );
    }

    if (lastPlayed) {
        const {title, subtitle} = formatNER(lastPlayed.NER, lastPlayed.video_title, lastPlayed.artist_name);
        return (
            <HeroLayout
                yt_id={lastPlayed.yt_id}
                title={title}
                artist={subtitle}
                anchorRef={anchorRef}
                eyebrow={
                    <span className="text-[13px] text-text-secondary">
                        Last played · {formatTimeAgo(lastPlayed.listened_at)}
                    </span>
                }
            />
        );
    }

    return (
        <section
            ref={anchorRef}
            className="rounded-[22px] bg-surface px-6 py-10 text-text-secondary [view-transition-name:now-playing]">
            Nothing played yet.
        </section>
    );
}

function HeroLayout({
    yt_id,
    title,
    artist,
    anchorRef,
    eyebrow,
    children,
}: {
    yt_id: string;
    title: string;
    artist: string;
    anchorRef: React.Ref<HTMLElement>;
    eyebrow: React.ReactNode;
    children?: React.ReactNode;
}) {
    return (
        <section
            ref={anchorRef}
            className="grid grid-cols-1 items-center gap-8 [view-transition-name:now-playing] sm:grid-cols-[240px_minmax(0,1fr)]">
            <a
                href={`https://www.youtube.com/watch?v=${yt_id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group/cover w-fit justify-self-center sm:justify-self-auto">
                <CoverSquare
                    yt_id={yt_id}
                    quality={ThumbnailQuality.HIGH}
                    className="size-60 rounded-[22px] shadow-[0_30px_80px_oklch(0_0_0/0.5)]"
                />
            </a>
            <div className="min-w-0">
                {eyebrow}
                <h2 className="mt-2.5 text-[34px] leading-[1.02] sm:text-[46px] font-semibold tracking-[-0.045em] break-words">
                    {title}
                </h2>
                <div className="mt-1.5 text-lg text-text-secondary">{artist}</div>
                {children}
            </div>
        </section>
    );
}

function describePlaybackStatus(status: VideoStatus) {
    if (status === VideoStatus.PAUSED) return "Paused";
    if (status === VideoStatus.ENDED) return "Just finished";
    return "Listening now";
}
