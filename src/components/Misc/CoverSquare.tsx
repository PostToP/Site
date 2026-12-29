import {cn} from "clsx-for-tailwind";
import YoutubeThumbnail, {ThumbnailQuality} from "./YoutubeThumbnail";

export const COVER_ZOOM = "transition-transform duration-250 ease-out motion-safe:group-hover/cover:scale-[1.06]";

export default function CoverSquare({
    yt_id,
    className,
    quality = ThumbnailQuality.LOW,
}: {
    yt_id: string;
    className: string;
    quality?: ThumbnailQuality;
}) {
    return (
        <div className={cn("relative shrink-0 overflow-hidden bg-white/5", className)}>
            <YoutubeThumbnail yt_id={yt_id} quality={quality} className={COVER_ZOOM} />
        </div>
    );
}
