import type {Data as ServerStats} from "@/utils/Backend/ServerBackend";

export default function SiteNumbers({stats}: {stats: ServerStats | null}) {
    const numbers = [
        {label: "music videos recognized", value: stats?.musicVideos},
        {label: "hours listened", value: stats ? Math.round(stats.totalListenedHours) : undefined},
        {label: "connected right now", value: stats?.connectedUsers},
    ];

    return (
        <dl className="mt-14 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {numbers.map(number => (
                <div
                    key={number.label}
                    className="flex flex-col-reverse gap-0.5 border-t-2 border-accent-primary pt-3.5">
                    <dt className="text-[13px] leading-tight text-text-secondary">{number.label}</dt>
                    <dd className="text-[40px] leading-none font-semibold tracking-[-0.04em] tabular-nums">
                        {number.value === undefined ? "–" : Number(number.value).toLocaleString()}
                    </dd>
                </div>
            ))}
        </dl>
    );
}
