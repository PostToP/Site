import {cn} from "clsx-for-tailwind";
import Image from "next/image";
import {COVER_ZOOM} from "./CoverSquare";

export default function ArtistAvatar({
    name,
    pictureUrl,
    sizePx,
    className,
}: {
    name: string;
    pictureUrl: string | null;
    sizePx: number;
    className?: string;
}) {
    return (
        <div
            className={cn(
                "relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-white/10",
                className,
            )}
            style={{width: sizePx, height: sizePx}}>
            {pictureUrl ? (
                <Image alt="" src={pictureUrl} fill className={cn("object-cover", COVER_ZOOM)} sizes={`${sizePx}px`} />
            ) : (
                <span aria-hidden="true" className="font-semibold text-text-secondary">
                    {name.charAt(0).toUpperCase()}
                </span>
            )}
        </div>
    );
}
