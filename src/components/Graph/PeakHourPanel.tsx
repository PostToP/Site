import type {UserSummary} from "@/utils/Backend/UserBackend";
import InsightPanel from "./InsightPanel";

const AXIS_HOURS = [0, 6, 12, 18, 23];
// Each title holds from its hour until the next one starts
const LISTENER_TITLES = [
    {fromHour: 0, title: "Night owl"},
    {fromHour: 5, title: "Early bird"},
    {fromHour: 10, title: "Daytime listener"},
    {fromHour: 17, title: "Evening listener"},
    {fromHour: 22, title: "Night owl"},
];
const NO_PEAK_TITLE = "Peak hour";

export default function PeakHourPanel({summary, username}: {summary: UserSummary | null; username: string}) {
    const playsByHour = summary?.plays_by_hour ?? [];
    const maxPlays = Math.max(1, ...playsByHour);
    const peakHour = summary?.peak_hour ?? null;

    return (
        <InsightPanel
            title={getListenerTitle(peakHour)}
            aside="by hour"
            fact={peakHour === null ? "–" : formatHour(peakHour)}
            factCaption={peakHour === null ? "no plays in this period" : `when ${username} plays the most`}>
            <div className="flex h-16 items-end gap-[3px]" role="img" aria-label={describeChart(playsByHour)}>
                {playsByHour.map((plays, hour) => (
                    <i
                        // biome-ignore lint/suspicious/noArrayIndexKey: the index is the hour of day
                        key={hour}
                        className={`flex-1 rounded-t-[3px] rounded-b-[1px] ${hour === peakHour ? "bg-accent-primary" : "bg-accent-primary/50"}`}
                        style={{height: `${(plays / maxPlays) * 100}%`}}
                    />
                ))}
            </div>
            <div className="mt-2 flex justify-between text-xs text-text-secondary">
                {AXIS_HOURS.map(hour => (
                    <span key={hour}>{hour}:00</span>
                ))}
            </div>
        </InsightPanel>
    );
}

function getListenerTitle(peakHour: number | null) {
    if (peakHour === null) return NO_PEAK_TITLE;
    return LISTENER_TITLES.findLast(listener => peakHour >= listener.fromHour)?.title ?? NO_PEAK_TITLE;
}

function formatHour(hour: number) {
    return new Date(2000, 0, 1, hour).toLocaleTimeString([], {hour: "numeric"});
}

function describeChart(playsByHour: number[]) {
    return playsByHour.map((plays, hour) => `${hour}:00 ${plays} plays`).join(", ");
}
