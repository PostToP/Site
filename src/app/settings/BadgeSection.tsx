import Card from "@/components/Card/Card";
import CopyButton from "@/components/Misc/CopyButton";
import {BADGE_LAYOUTS, buildBadgeMarkdown, buildBadgeUrl} from "@/utils/Badge";

export default function BadgeSection({handle, username}: {handle: string; username: string}) {
    return (
        <Card className="mt-3 flex flex-col gap-4 px-[22px]">
            <div>
                <h2 className="text-[15px] font-semibold">Badge</h2>
                <p className="text-[13px] text-text-secondary">
                    A live image of what you're playing, for a README, a forum signature or a stream.
                </p>
            </div>
            <ul className="flex flex-wrap items-end gap-x-6 gap-y-5">
                {BADGE_LAYOUTS.map(layout => (
                    <li key={layout.id} className="flex max-w-full flex-col gap-2.5">
                        {/* biome-ignore lint/performance/noImgElement: the badge is a server-rendered SVG that next/image cannot optimise */}
                        <img
                            src={buildBadgeUrl(handle, layout.id)}
                            alt={`${layout.label} badge preview`}
                            className="h-auto max-w-full self-start"
                        />
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-[13px] text-text-secondary">{layout.label}</span>
                            <CopyButton
                                label="Copy Markdown"
                                copiedLabel="Copied"
                                readText={() => buildBadgeMarkdown(handle, username, layout.id, window.location.origin)}
                            />
                        </div>
                    </li>
                ))}
            </ul>
        </Card>
    );
}
