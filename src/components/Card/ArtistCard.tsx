import ArtistAvatar from "../Misc/ArtistAvatar";

export interface TopArtists {
    artist_id: string;
    artist_name: string;
    artist_profile_picture_url: string | null;
    listen_count: string;
}

// YouTube's auto-generated artist channels end in " - Topic"
export function formatArtistName(artistName: string) {
    return artistName.replace(" - Topic", "");
}

export default function ArtistCard({artist}: {artist: TopArtists}) {
    const name = formatArtistName(artist.artist_name);

    return (
        <li>
            <a
                href={`https://www.youtube.com/channel/${artist.artist_id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group/cover flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors duration-150 hover:bg-white/8">
                <ArtistAvatar name={name} pictureUrl={artist.artist_profile_picture_url} sizePx={40} />
                <b className="min-w-0 flex-1 truncate font-semibold">{name}</b>
                <span className="text-[13px] whitespace-nowrap text-text-secondary tabular-nums">
                    {Number(artist.listen_count).toLocaleString()} plays
                </span>
            </a>
        </li>
    );
}
