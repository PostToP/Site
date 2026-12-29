import {ACTIVITY_WEEKS, type ActivityDay, type UserActivity} from "@/utils/Activity";
import InsightPanel from "./InsightPanel";

const ACTIVITY_LEVELS = 4;
const LEVEL_CLASSES = [
    "bg-white/6",
    "bg-accent-primary/28",
    "bg-accent-primary/50",
    "bg-accent-primary/75",
    "bg-accent-primary",
];
const SECONDS_PER_MINUTE = 60;

export default function StreakPanel({activity}: {activity: UserActivity | null}) {
    const days = activity?.days ?? [];
    const maxSeconds = Math.max(1, ...days.map(day => day.total_seconds));

    return (
        <InsightPanel
            title="Streak"
            aside={`${ACTIVITY_WEEKS} weeks`}
            fact={activity ? formatDays(activity.current_streak_days) : "–"}
            factCaption={activity ? `best in ${ACTIVITY_WEEKS} weeks: ${formatDays(activity.best_streak_days)}` : ""}>
            <div
                className="grid grid-flow-col grid-rows-7 gap-[3px]"
                style={{gridTemplateColumns: `repeat(${ACTIVITY_WEEKS}, 1fr)`}}>
                {days.map(day => (
                    <i
                        key={day.date}
                        title={day.is_future ? undefined : describeDay(day)}
                        className={`aspect-square rounded-[3px] ${day.is_future ? "invisible" : LEVEL_CLASSES[getActivityLevel(day.total_seconds, maxSeconds)]}`}
                    />
                ))}
            </div>
        </InsightPanel>
    );
}

function getActivityLevel(totalSeconds: number, maxSeconds: number) {
    if (totalSeconds === 0) return 0;
    return Math.ceil((totalSeconds / maxSeconds) * ACTIVITY_LEVELS);
}

function formatDays(days: number) {
    return `${days} ${days === 1 ? "day" : "days"}`;
}

function describeDay(day: ActivityDay) {
    return `${day.date}: ${Math.round(day.total_seconds / SECONDS_PER_MINUTE)} min`;
}
