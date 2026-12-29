import {getImageProps} from "next/image";

function getBackgroundImage(srcSet = "") {
    const imageSet = srcSet
        .split(", ")
        .map(str => {
            const [url, dpi] = str.split(" ");
            return `url("${url}") ${dpi}`;
        })
        .join(", ");
    return `image-set(${imageSet})`;
}

export enum ThumbnailQuality {
    A = "0.jpg",
    B = "1.jpg",
    C = "2.jpg",
    D = "3.jpg",
    STANDARD = "sddefault.jpg",
    LOW = "mqdefault.jpg",
    HIGH = "hqdefault.jpg",
    MAX = "maxresdefault.jpg",
}

function containsBlackBars(quality: ThumbnailQuality) {
    return !(quality === ThumbnailQuality.LOW || quality === ThumbnailQuality.MAX);
}

function buildThumbnailSrcSet(yt_id: string, quality: ThumbnailQuality) {
    const [width, height] = containsBlackBars(quality) ? [480, 360] : [320, 180];
    const {
        props: {srcSet},
    } = getImageProps({alt: "", width, height, src: `https://i.ytimg.com/vi/${yt_id}/${quality}`});
    return srcSet;
}

// Resolves once the browser holds the image YoutubeThumbnail will show; a failed load resolves too, as the
// thumbnail then renders its empty background either way
export async function preloadYoutubeThumbnail(yt_id: string, quality: ThumbnailQuality) {
    const image = new Image();
    image.srcset = buildThumbnailSrcSet(yt_id, quality) ?? "";
    await image.decode().catch(() => undefined);
}

export default function YoutubeThumbnail({
    yt_id,
    className,
    quality = ThumbnailQuality.HIGH,
}: {
    yt_id: string;
    className?: string;
    quality?: ThumbnailQuality;
}) {
    const blackBars = containsBlackBars(quality);
    const style = {backgroundImage: getBackgroundImage(buildThumbnailSrcSet(yt_id, quality))};
    return (
        <div className={`absolute left-0 top-0 size-full overflow-hidden p-4 ${className}`}>
            <div
                style={style}
                className={`absolute left-1/2 aspect-video -translate-x-1/2 bg-cover bg-center ${blackBars ? "-top-[18%] h-[135%] w-[185%]" : "top-0 h-full w-[185%]"}`}
            />
        </div>
    );
}
