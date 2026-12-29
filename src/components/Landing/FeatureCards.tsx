import {buildBadgeUrl} from "@/utils/Badge";
import ExampleCoverCard from "../Card/ExampleCoverCard";
import LiveDot from "../Misc/LiveDot";
import ExampleCoverArt, {type ExampleCover} from "./ExampleCoverArt";

// Example data only: marketing pages never show a real person, artist or what someone is playing
const EXAMPLE_LIVE_COVER: ExampleCover = "neon-rain";
const EXAMPLE_TOP_TRACKS: {cover: ExampleCover; title: string; artist: string}[] = [
    {cover: "low-tide", title: "Low Tide", artist: "Night Districts"},
    {cover: "paper-lanterns", title: "Paper Lanterns", artist: "Juno Vale"},
];
const EXAMPLE_BADGE_TRACK = {cover: "northbound", title: "Northbound", artist: "Fjord"} as const;
const EXAMPLE_HANDLE = "alex";
const EXAMPLE_RANGES = ["7 days", "30 days", "This year"];
const EXAMPLE_ACTIVE_RANGE = "30 days";

export default function FeatureCards() {
    return (
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
            <ExampleCoverCard
                cover={EXAMPLE_LIVE_COVER}
                label={
                    <>
                        <LiveDot />
                        Listening now
                    </>
                }
                title="Live"
                subtitle="Your profile shows the song you're playing, with its progress."
                className="h-[340px] [&_h3]:text-[34px]"
            />

            <FeatureCard
                title="Stats"
                description="Top tracks, artists and listening time, from the last 7 days to all time.">
                <div aria-hidden="true">
                    <div className="mb-3 flex w-fit gap-0.5 rounded-xl bg-black/30 p-1 text-xs">
                        {EXAMPLE_RANGES.map(range => (
                            <span
                                key={range}
                                className={`rounded-lg px-2.5 py-1.5 ${range === EXAMPLE_ACTIVE_RANGE ? "bg-accent-primary font-semibold text-on-accent" : "text-text-secondary"}`}>
                                {range}
                            </span>
                        ))}
                    </div>
                    <ol>
                        {EXAMPLE_TOP_TRACKS.map((track, index) => (
                            <li
                                key={track.cover}
                                className="flex items-center gap-2.5 border-t border-border py-[7px] first:border-0">
                                <span className="w-3.5 text-[13px] text-text-secondary tabular-nums">{index + 1}</span>
                                <ExampleCoverArt cover={track.cover} className="size-9 shrink-0 rounded-lg" />
                                <div className="flex min-w-0 flex-col gap-0.5">
                                    <b className="truncate leading-tight font-semibold">{track.title}</b>
                                    <span className="truncate text-[13px] text-text-secondary">{track.artist}</span>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </FeatureCard>

            <FeatureCard
                title="Badge"
                description="A now-playing image you can drop into a README, a forum signature or a stream.">
                <div>
                    <div
                        aria-hidden="true"
                        className="relative isolate flex items-center gap-3 overflow-hidden rounded-2xl bg-surface-secondary p-2.5">
                        <div className="absolute -inset-10 -z-10 opacity-60 blur-[28px] saturate-[1.6]">
                            <ExampleCoverArt cover={EXAMPLE_BADGE_TRACK.cover} className="size-full" />
                        </div>
                        <ExampleCoverArt cover={EXAMPLE_BADGE_TRACK.cover} className="size-14 shrink-0 rounded-[6px]" />
                        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                            <span className="flex items-center gap-1.5 text-[11px] font-semibold">
                                <LiveDot />
                                {EXAMPLE_HANDLE} is listening
                            </span>
                            <b className="truncate text-[15px] leading-tight font-semibold">
                                {EXAMPLE_BADGE_TRACK.title}
                            </b>
                            <span className="truncate text-xs text-white/72">{EXAMPLE_BADGE_TRACK.artist}</span>
                            <div className="mt-1 h-[3px] rounded-full bg-white/18">
                                <div className="h-full w-2/5 rounded-full bg-white/90" />
                            </div>
                        </div>
                    </div>
                    <code className="mt-3 block truncate rounded-[10px] bg-black/30 px-3 py-2.5 font-mono text-xs text-text-secondary">
                        ![PostToP]({buildBadgeUrl(EXAMPLE_HANDLE, "classic")})
                    </code>
                </div>
            </FeatureCard>
        </div>
    );
}

function FeatureCard({title, description, children}: {title: string; description: string; children: React.ReactNode}) {
    return (
        <div className="flex h-[340px] flex-col justify-between rounded-[26px] bg-surface p-5">
            {children}
            <div className="flex flex-col gap-1">
                <h3 className="text-[34px] leading-none font-bold tracking-[-0.045em]">{title}</h3>
                <p className="mt-1.5 text-sm leading-[1.45] text-text-secondary">{description}</p>
            </div>
        </div>
    );
}
