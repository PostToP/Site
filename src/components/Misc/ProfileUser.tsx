import type {UserProfile} from "@/utils/Backend/UserBackend";
import type {RangeId} from "@/utils/DateRange";
import CopyButton from "./CopyButton";
import DateSelector from "./DateSelector";

export default function ProfileUser({
    user,
    rangeId,
    onRangeChange,
}: {
    user: UserProfile;
    rangeId: RangeId;
    onRangeChange: (rangeId: RangeId) => void;
}) {
    return (
        <div className="mt-2 mb-7 flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3.5">
                <div
                    aria-hidden="true"
                    className="grid size-14 shrink-0 place-items-center rounded-full bg-accent-primary text-2xl font-bold text-on-accent">
                    {user.username.charAt(0).toUpperCase()}
                </div>
                <div className="flex min-w-0 flex-col gap-0.5">
                    <h1 className="truncate text-[26px] leading-tight font-semibold tracking-[-0.03em]">
                        {user.username}
                    </h1>
                    <span className="truncate text-[13px] text-text-secondary">
                        @{user.handle}
                        {user.created_at && ` · joined ${formatJoinedMonth(user.created_at)}`}
                    </span>
                </div>
            </div>
            <div className="ml-auto flex flex-wrap justify-end gap-2">
                <DateSelector value={rangeId} onChange={onRangeChange} />
                <CopyButton label="Share" copiedLabel="Link copied" readText={() => window.location.href} />
            </div>
        </div>
    );
}

function formatJoinedMonth(createdAt: string) {
    return new Date(createdAt).toLocaleDateString(undefined, {month: "long", year: "numeric"});
}
