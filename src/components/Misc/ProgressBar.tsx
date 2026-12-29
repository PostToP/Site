import {cn} from "clsx-for-tailwind";
import {formatSecondsAsMinutes} from "@/utils/Date";

export default function ProgressBar({
    positionSeconds,
    durationSeconds,
    barClassName = "bg-accent-primary",
    className,
}: {
    positionSeconds: number;
    durationSeconds: number;
    barClassName?: string;
    className?: string;
}) {
    const progressPercent = durationSeconds > 0 ? Math.min(100, (positionSeconds / durationSeconds) * 100) : 0;

    return (
        <div className={className}>
            <div
                role="progressbar"
                aria-label="Playback position"
                aria-valuemin={0}
                aria-valuemax={Math.floor(durationSeconds)}
                aria-valuenow={Math.floor(positionSeconds)}
                className="h-[5px] overflow-hidden rounded-full bg-white/18">
                <div className={cn("h-full rounded-full", barClassName)} style={{width: `${progressPercent}%`}} />
            </div>
            <div className="mt-1.5 flex justify-between text-xs text-text-secondary tabular-nums">
                <span>{formatSecondsAsMinutes(Math.floor(positionSeconds))}</span>
                <span>{formatSecondsAsMinutes(Math.floor(durationSeconds))}</span>
            </div>
        </div>
    );
}
