import {RANGE_OPTIONS, type RangeId} from "@/utils/DateRange";

export default function DateSelector({value, onChange}: {value: RangeId; onChange: (rangeId: RangeId) => void}) {
    return (
        <fieldset className="flex gap-0.5 rounded-xl bg-black/30 p-1 text-[13px]">
            <legend className="sr-only">Time period</legend>
            {RANGE_OPTIONS.map(option => (
                <button
                    key={option.id}
                    type="button"
                    aria-pressed={option.id === value}
                    onClick={() => onChange(option.id)}
                    className="min-h-9 cursor-pointer rounded-lg px-2 whitespace-nowrap sm:px-3 text-text-secondary hover:text-text aria-pressed:bg-accent-primary aria-pressed:font-semibold aria-pressed:text-on-accent">
                    {option.label}
                </button>
            ))}
        </fieldset>
    );
}
