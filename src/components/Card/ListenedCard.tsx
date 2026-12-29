import {formatTimeAgo} from "@/utils/Date";
import formatNER, {type NERResult} from "@/utils/NER";

export interface ListenedMusic {
    yt_id: string;
    listened_at: string;
    video_title: string;
    artist_name: string;
    NER: NERResult | null;
}

export default function ListenedCard({
    item: music,
    viewTransitionName,
}: {
    item: ListenedMusic;
    viewTransitionName?: string;
}) {
    const {title, subtitle} = formatNER(music.NER, music.video_title, music.artist_name);

    return (
        <li className="border-t border-border first:border-0" style={{viewTransitionName}}>
            <a
                href={`https://www.youtube.com/watch?v=${music.yt_id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="-mx-2 flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors duration-150 hover:bg-white/8">
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <b className="truncate leading-tight font-semibold">{title}</b>
                    <span className="truncate text-[13px] text-text-secondary">{subtitle}</span>
                </div>
                <span className="text-[13px] whitespace-nowrap text-text-secondary tabular-nums">
                    {formatTimeAgo(music.listened_at)}
                </span>
            </a>
        </li>
    );
}
