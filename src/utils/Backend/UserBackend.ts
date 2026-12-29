import type {User} from "@/context/AuthContext";
import {buildUserActivity, getActivityWindowStart, type UserActivity} from "../Activity";
import {convertDateRangeToFilters, type DateRange} from "../DateRange";
import {Backend, type BackendResponse} from "./Backend";

export type UserUpdatePayload = Partial<{
    email: string;
    displayName: string;
    handle: string;
    currentPassword: string;
    newPassword: string;
}>;

export type UserProfile = User & {
    email?: string;
    mail?: string;
    displayName?: string;
    display_name?: string;
    created_at?: string;
};

export interface ListenSegment {
    day: Date;
    total_seconds: number;
}

export interface UserStats {
    total_listens: number;
    total_listens_filtered: number;
    listen_segments: ListenSegment[];
}

export interface UserSummary {
    plays: number;
    listened_seconds: number;
    artist_count: number;
    plays_by_hour: number[];
    peak_hour: number | null;
}

// pg sends bigint and numeric columns as strings
interface UserStatsResponse {
    total_listens: number | string;
    total_listens_filtered: number | string;
    listen_segments: {day: string; total_seconds: number | string}[];
}

function convertUserStatsResponse(response: UserStatsResponse): UserStats {
    return {
        total_listens: Number(response.total_listens),
        total_listens_filtered: Number(response.total_listens_filtered),
        listen_segments: response.listen_segments.map(segment => ({
            day: new Date(segment.day),
            total_seconds: Number(segment.total_seconds),
        })),
    };
}

export default class UserBackend extends Backend {
    static async getUserTopMusic(
        handle: string,
        filters: Partial<{startDate: string; endDate: string; limit: number; offset: number}> = {},
    ): Promise<BackendResponse<any[]>> {
        return UserBackend.GET(`/user/${handle}/top`, {
            type: "music",
            ...filters,
        });
    }

    static async getUserTopArtists(
        handle: string,
        filters: Partial<{startDate: string; endDate: string; limit: number; offset: number}> = {},
    ): Promise<BackendResponse<any[]>> {
        return UserBackend.GET(`/user/${handle}/top`, {
            type: "artist",
            ...filters,
        });
    }

    static async getListenHistory(user_handle: string, limit = 50, offset = 0): Promise<BackendResponse<any[]>> {
        return UserBackend.GET(`/user/${user_handle}/history`, {
            limit: limit,
            offset: offset,
        });
    }

    static async getUserStats(
        user_handle: string,
        filters: Partial<{startDate: string; endDate: string}> = {},
    ): Promise<BackendResponse<UserStats>> {
        const response = await UserBackend.GET<UserStatsResponse>(`/user/${user_handle}/stats`, filters);
        if (!response.ok) return response;
        return {ok: true, data: convertUserStatsResponse(response.data)};
    }

    static async getUserSummary(user_handle: string, dateRange: DateRange): Promise<BackendResponse<UserSummary>> {
        return UserBackend.GET(`/user/${user_handle}/summary`, {
            ...convertDateRangeToFilters(dateRange),
            timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        });
    }

    static async getUserActivity(user_handle: string): Promise<BackendResponse<UserActivity>> {
        const windowStart = getActivityWindowStart();
        const response = await UserBackend.getUserStats(user_handle, {
            startDate: windowStart.toISOString(),
            endDate: new Date().toISOString(),
        });
        if (!response.ok) return response;
        return {ok: true, data: buildUserActivity(response.data.listen_segments, windowStart)};
    }

    static async getUserInfo(user_handle: string): Promise<BackendResponse<UserProfile>> {
        return UserBackend.GET(`/user/${user_handle}`);
    }

    static async updateUserInfo(
        user_handle: string,
        updates: UserUpdatePayload,
    ): Promise<BackendResponse<UserProfile>> {
        const filteredUpdates = Object.fromEntries(
            Object.entries(updates).filter(([, value]) => value !== undefined && value !== ""),
        );

        return UserBackend.PUT(`/user/${user_handle}`, filteredUpdates);
    }

    static async deleteUserAccount(user_handle: string): Promise<BackendResponse<null>> {
        return UserBackend.DELETE(`/user/${user_handle}`);
    }
}
