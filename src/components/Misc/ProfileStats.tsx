import type {UserSummary} from "@/utils/Backend/UserBackend";

const SECONDS_PER_HOUR = 3600;

export default function ProfileStats({summary}: {summary: UserSummary | null}) {
    const stats = [
        {label: "plays", value: summary ? summary.plays.toLocaleString() : "–"},
        {label: "listened", value: summary ? `${Math.round(summary.listened_seconds / SECONDS_PER_HOUR)} h` : "–"},
        {label: "artists", value: summary ? summary.artist_count.toLocaleString() : "–"},
    ];

    return (
        <dl className="mt-9 flex">
            {stats.map(stat => (
                <div
                    key={stat.label}
                    className="flex flex-1 flex-col-reverse gap-0.5 border-l border-border pl-4 first:border-0 sm:pl-6 first:pl-0">
                    <dt className="text-[13px] leading-tight text-text-secondary">{stat.label}</dt>
                    <dd className="text-[26px] leading-none sm:text-[30px] font-semibold tracking-[-0.04em] tabular-nums">
                        {stat.value}
                    </dd>
                </div>
            ))}
        </dl>
    );
}
