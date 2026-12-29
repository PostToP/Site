import formatNER, {type NERResult} from "@/utils/NER";
import CoverSquare from "../Misc/CoverSquare";

export interface ListenedMusic {
    yt_id: string;
    video_title: string;
    listen_count: string;
    version_count: string;
    channel: Channel;
    NER: NERResult | null;
}

export interface Channel {
    yt_id: string;
    name: string;
    profile_picture_url: string | null;
}

export default function MusicCard({music}: {music: ListenedMusic}) {
    const {title, subtitle} = formatNER(music.NER, music.video_title, music.channel.name);

    return (
        <li>
            <a
                href={`https://www.youtube.com/watch?v=${music.yt_id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group/cover flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors duration-150 hover:bg-white/8">
                <CoverSquare yt_id={music.yt_id} className="size-10 rounded-lg" />
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <b className="truncate leading-tight font-semibold">{title}</b>
                    <span className="truncate text-[13px] text-text-secondary">{subtitle}</span>
                </div>
                <div className="flex flex-col items-end text-[13px] whitespace-nowrap text-text-secondary tabular-nums">
                    <span>{Number(music.listen_count).toLocaleString()} plays</span>
                    {Number(music.version_count) > 1 && <span className="text-xs">{music.version_count} versions</span>}
                </div>
            </a>
        </li>
    );
}
