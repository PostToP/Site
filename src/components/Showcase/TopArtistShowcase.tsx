import {cn} from "clsx-for-tailwind";
import Image from "next/image";
import {useEffect, useRef, useState} from "react";
import UserBackend from "@/utils/Backend/UserBackend";
import {convertDateRangeToFilters, type DateRange, type RangeId} from "@/utils/DateRange";
import {formatArtistName, type TopArtists} from "../Card/ArtistCard";
import ArtistAvatar from "../Misc/ArtistAvatar";
import {COVER_ZOOM} from "../Misc/CoverSquare";
import SectionHeader from "../Misc/SectionHeader";
import SkeletonBlock from "../Misc/SkeletonBlock";
import TopArtistModal from "../Modal/TopArtistModal";

const LISTED_ARTISTS = 5;
const ARTIST_PLACEHOLDER_IDS = Array.from({length: LISTED_ARTISTS}, (_, index) => `artist-placeholder-${index}`);

export default function TopArtistShowcase({
    user_handle,
    dateRange,
    rangeId,
}: {
    user_handle: string;
    dateRange: DateRange;
    rangeId: RangeId;
}) {
    const [topArtists, setTopArtists] = useState<TopArtists[] | null>(null);
    const modalRef = useRef<any>(null);

    useEffect(() => {
        async function fetchTopArtists() {
            const response = await UserBackend.getUserTopArtists(user_handle, convertDateRangeToFilters(dateRange));
            if (!response.ok) {
                console.error("Failed to fetch top artists:", response.error);
                return;
            }
            setTopArtists(response.data);
        }
        fetchTopArtists();
    }, [user_handle, dateRange]);

    const [topArtist, ...otherArtists] = topArtists ?? [];

    return (
        <section>
            <SectionHeader title="Top artists">
                <button
                    type="button"
                    className="-my-3 cursor-pointer py-3 hover:text-text"
                    onClick={() => modalRef.current.open()}>
                    See all
                </button>
            </SectionHeader>

            {topArtists === null && <TopArtistsSkeleton />}
            {topArtists?.length === 0 && <p className="text-text-secondary">No plays in this period yet.</p>}
            {topArtist && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-[300px_minmax(0,1fr)]">
                    <TopArtistCard artist={topArtist} />
                    <ul className="glass flex flex-col justify-center px-6 py-5">
                        {otherArtists.slice(0, LISTED_ARTISTS).map(artist => (
                            <ArtistBarRow
                                key={artist.artist_id}
                                artist={artist}
                                topListenCount={Number(topArtist.listen_count)}
                            />
                        ))}
                    </ul>
                </div>
            )}
            <TopArtistModal ref={modalRef} userId={user_handle} initialRangeId={rangeId} />
        </section>
    );
}

function TopArtistCard({artist}: {artist: TopArtists}) {
    return (
        <a
            href={`https://www.youtube.com/channel/${artist.artist_id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group/cover relative isolate flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[26px] bg-surface p-5">
            {artist.artist_profile_picture_url && (
                <Image
                    alt=""
                    src={artist.artist_profile_picture_url}
                    fill
                    sizes="300px"
                    className={cn("-z-20 object-cover", COVER_ZOOM)}
                />
            )}
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg_in_oklab,oklch(0_0_0/0.7),transparent_34%,transparent_45%,oklch(0_0_0/0.82))]" />
            <span className="text-[13px] font-semibold [text-shadow:0_1px_10px_oklch(0_0_0/0.9)]">#1 artist</span>
            <div className="flex flex-col gap-1">
                <h3 className="text-[40px] leading-none font-bold tracking-[-0.045em] break-words">
                    {formatArtistName(artist.artist_name)}
                </h3>
                <span className="text-sm">{Number(artist.listen_count).toLocaleString()} plays</span>
            </div>
        </a>
    );
}

function ArtistBarRow({artist, topListenCount}: {artist: TopArtists; topListenCount: number}) {
    const listenCount = Number(artist.listen_count);
    const name = formatArtistName(artist.artist_name);

    return (
        <li>
            <a
                href={`https://www.youtube.com/channel/${artist.artist_id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group/cover -mx-2 flex items-center gap-3 rounded-xl px-2 py-1.5 transition-colors duration-150 hover:bg-white/8">
                <ArtistAvatar name={name} pictureUrl={artist.artist_profile_picture_url} sizePx={40} />
                <div className="min-w-0 flex-1">
                    <div className="mb-1.5 flex justify-between gap-3">
                        <b className="truncate font-medium">{name}</b>
                        <span className="text-text-secondary tabular-nums">{listenCount.toLocaleString()}</span>
                    </div>
                    <div className="h-1 rounded-full bg-white/12">
                        <div
                            className="h-full rounded-full bg-accent-primary"
                            style={{width: `${(listenCount / Math.max(1, topListenCount)) * 100}%`}}
                        />
                    </div>
                </div>
            </a>
        </li>
    );
}

function TopArtistsSkeleton() {
    return (
        <div aria-hidden="true" className="grid grid-cols-1 gap-3 sm:grid-cols-[300px_minmax(0,1fr)]">
            <SkeletonBlock className="min-h-[300px] rounded-[26px]" />
            <div className="glass flex flex-col justify-center gap-4 px-6 py-5">
                {ARTIST_PLACEHOLDER_IDS.map(placeholderId => (
                    <div key={placeholderId} className="flex items-center gap-3">
                        <SkeletonBlock className="size-10 rounded-full" />
                        <SkeletonBlock className="h-4 flex-1" />
                    </div>
                ))}
            </div>
        </div>
    );
}
