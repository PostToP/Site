export interface DateRange {
    startDate: Date;
    endDate: Date;
}

export const RANGE_OPTIONS = [
    {id: "week", label: "7 days", description: "last 7 days"},
    {id: "month", label: "30 days", description: "last 30 days"},
    {id: "year", label: "This year", description: "this year"},
    {id: "all", label: "All time", description: "all time"},
] as const;

export type RangeId = (typeof RANGE_OPTIONS)[number]["id"];

const DAY_MS = 24 * 60 * 60 * 1000;

export function buildDateRange(rangeId: RangeId): DateRange {
    const endDate = new Date();
    if (rangeId === "week") return {startDate: new Date(endDate.getTime() - 7 * DAY_MS), endDate};
    if (rangeId === "month") return {startDate: new Date(endDate.getTime() - 30 * DAY_MS), endDate};
    if (rangeId === "year") return {startDate: new Date(endDate.getFullYear(), 0, 1), endDate};
    // The server falls back to the last 7 days when startDate is missing, so all time sends the epoch
    return {startDate: new Date(0), endDate};
}

export function getRangeDescription(rangeId: RangeId) {
    return RANGE_OPTIONS.find(option => option.id === rangeId)?.description ?? "";
}

export function convertDateRangeToFilters(dateRange: DateRange) {
    return {startDate: dateRange.startDate.toISOString(), endDate: dateRange.endDate.toISOString()};
}
