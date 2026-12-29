import type {ListenSegment} from "./Backend/UserBackend";

export const ACTIVITY_WEEKS = 26;

const DAY_MS = 24 * 60 * 60 * 1000;

export interface ActivityDay {
    date: string;
    total_seconds: number;
    is_future: boolean;
}

export interface UserActivity {
    days: ActivityDay[];
    current_streak_days: number;
    best_streak_days: number;
}

// Monday of the week ACTIVITY_WEEKS - 1 weeks ago, in UTC, because the server buckets listen_segments by UTC day
export function getActivityWindowStart(today = new Date()) {
    const todayUtc = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
    const daysSinceMonday = (today.getUTCDay() + 6) % 7;
    return new Date(todayUtc - (daysSinceMonday + (ACTIVITY_WEEKS - 1) * 7) * DAY_MS);
}

export function buildUserActivity(segments: ListenSegment[], windowStart: Date, today = new Date()): UserActivity {
    const secondsByDate = new Map(segments.map(segment => [formatUtcDate(segment.day), segment.total_seconds]));
    const todayDate = formatUtcDate(today);

    const days: ActivityDay[] = [];
    for (let dayIndex = 0; dayIndex < ACTIVITY_WEEKS * 7; dayIndex++) {
        const date = formatUtcDate(new Date(windowStart.getTime() + dayIndex * DAY_MS));
        days.push({date, total_seconds: secondsByDate.get(date) ?? 0, is_future: date > todayDate});
    }

    const pastDays = days.filter(day => !day.is_future);
    return {
        days,
        current_streak_days: countCurrentStreakDays(pastDays),
        best_streak_days: countBestStreakDays(pastDays),
    };
}

// A streak stays current until today ends, so before the first play today it counts back from yesterday
function countCurrentStreakDays(pastDays: ActivityDay[]) {
    let dayIndex = pastDays.length - 1;
    if (dayIndex >= 0 && pastDays[dayIndex].total_seconds === 0) dayIndex--;

    let streakDays = 0;
    while (dayIndex >= 0 && pastDays[dayIndex].total_seconds > 0) {
        streakDays++;
        dayIndex--;
    }
    return streakDays;
}

function countBestStreakDays(pastDays: ActivityDay[]) {
    let bestDays = 0;
    let runDays = 0;
    for (const day of pastDays) {
        runDays = day.total_seconds > 0 ? runDays + 1 : 0;
        bestDays = Math.max(bestDays, runDays);
    }
    return bestDays;
}

function formatUtcDate(date: Date) {
    return date.toISOString().slice(0, 10);
}
