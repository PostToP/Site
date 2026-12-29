import ExampleCoverCard from "../Card/ExampleCoverCard";
import LiveDot from "../Misc/LiveDot";
import ExampleCoverArt, {EXAMPLE_COVER_HUES} from "./ExampleCoverArt";

// Example data only: marketing pages never show a real person, artist or what someone is playing
const EXAMPLE_ARTIST = {cover: "northbound", name: "Fjord", plays: 118} as const;
const EXAMPLE_TRACK = {cover: "afterglow", title: "Afterglow Avenue", artist: "Velvet Static"} as const;
const EXAMPLE_MONTH_PLAYS = 1284;

// Each card sits in a still wrapper that takes the hover, so the card can lift and straighten without
// sliding out from under the pointer
const CARD_LIFT =
    "size-full transition-[rotate,translate] duration-250 ease-out motion-safe:group-hover:-translate-y-3";

export default function HeroFan() {
    const monthName = new Date().toLocaleDateString(undefined, {month: "long"});

    return (
        <div aria-hidden="true" className="relative hidden h-[420px] md:block">
            <div className="group absolute top-[76px] left-0 h-[270px] w-[180px]">
                <ExampleCoverCard
                    cover={EXAMPLE_ARTIST.cover}
                    label="Top artist"
                    title={EXAMPLE_ARTIST.name}
                    subtitle={`${EXAMPLE_ARTIST.plays} plays`}
                    className={`${CARD_LIFT} -rotate-8 p-4 motion-safe:group-hover:-rotate-4 [&_h3]:text-[28px]`}
                />
            </div>
            <div className="group absolute top-2.5 left-[110px] z-[3] h-[270px] w-[180px]">
                <div
                    style={{"--np-h": EXAMPLE_COVER_HUES[EXAMPLE_TRACK.cover]} as React.CSSProperties}
                    className={`tint ${CARD_LIFT} isolate flex flex-col justify-between overflow-hidden rounded-[26px] p-4 shadow-[0_30px_70px_oklch(0_0_0/0.55)] motion-safe:group-hover:rotate-2`}>
                    <span className="flex items-center gap-2 text-[13px] font-semibold">
                        <LiveDot />
                        Listening now
                    </span>
                    <ExampleCoverArt cover={EXAMPLE_TRACK.cover} className="size-[120px] rounded-[10px]" />
                    <div className="flex flex-col gap-1">
                        <h3 className="text-[22px] leading-none font-bold tracking-[-0.045em]">
                            {EXAMPLE_TRACK.title}
                        </h3>
                        <span className="text-sm text-text-secondary">{EXAMPLE_TRACK.artist}</span>
                    </div>
                </div>
            </div>
            <div className="group absolute top-[130px] left-[220px] z-[2] h-[270px] w-[180px]">
                <div
                    className={`${CARD_LIFT} flex rotate-8 flex-col items-end justify-end rounded-[26px] bg-accent-primary p-4 text-right text-on-accent motion-safe:group-hover:rotate-4`}>
                    <b className="text-[44px] leading-none font-bold tracking-[-0.045em] tabular-nums">
                        {EXAMPLE_MONTH_PLAYS.toLocaleString()}
                    </b>
                    <span className="text-[13px]">plays in {monthName}</span>
                </div>
            </div>
        </div>
    );
}
