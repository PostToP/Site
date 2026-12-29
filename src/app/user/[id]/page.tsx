"use client";
import {notFound, useParams} from "next/navigation";
import {useCallback, useEffect, useMemo, useRef, useState} from "react";
import CurrentlyListeningCard from "@/components/Card/CurrentlyListeningCard";
import type {ListenedMusic} from "@/components/Card/ListenedCard";
import NowPlayingBar from "@/components/Card/NowPlayingBar";
import PeakHourPanel from "@/components/Graph/PeakHourPanel";
import StreakPanel from "@/components/Graph/StreakPanel";
import ListenHistory from "@/components/List/ListenHistory";
import CoverSky from "@/components/Misc/CoverSky";
import ProfileStats from "@/components/Misc/ProfileStats";
import ProfileUser from "@/components/Misc/ProfileUser";
import SectionHeader from "@/components/Misc/SectionHeader";
import TopArtistShowcase from "@/components/Showcase/TopArtistShowcase";
import TopMusicShowcase from "@/components/Showcase/TopMusicShowcase";
import {useCoverHue} from "@/hooks/useCoverHue";
import {useCurrentlyListening} from "@/hooks/useCurrentlyListening";
import type {UserActivity} from "@/utils/Activity";
import type {UserSummary} from "@/utils/Backend/UserBackend";
import UserBackend, {type UserProfile} from "@/utils/Backend/UserBackend";
import {findNearestEquivalentHue, VIOLET_HUE} from "@/utils/CoverHue";
import {buildDateRange, getRangeDescription, type RangeId} from "@/utils/DateRange";
import ProfileSkeleton from "./ProfileSkeleton";

const RECENT_PLAYS = 6;
const DEFAULT_RANGE: RangeId = "month";

export default function UserPage() {
    const {id} = useParams<{id: string}>();
    const [user, setUser] = useState<UserProfile | null>(null);
    const [isUserMissing, setIsUserMissing] = useState(false);
    const [rangeId, setRangeId] = useState<RangeId>(DEFAULT_RANGE);
    const dateRange = useMemo(() => buildDateRange(rangeId), [rangeId]);
    const [summary, setSummary] = useState<UserSummary | null>(null);
    const [activity, setActivity] = useState<UserActivity | null>(null);
    const [recentPlays, setRecentPlays] = useState<ListenedMusic[]>([]);
    const [heroElement, setHeroElement] = useState<HTMLElement | null>(null);

    const addRecordedPlayToRecent = useCallback((play: ListenedMusic) => {
        setRecentPlays(plays => [play, ...plays].slice(0, RECENT_PLAYS));
    }, []);
    const currentTrack = useCurrentlyListening(id, addRecordedPlayToRecent);
    const coverHue = useCoverHue(currentTrack?.video.watchID ?? null) ?? VIOLET_HUE;
    useDocumentHue(coverHue);

    useEffect(() => {
        async function fetchProfile() {
            const [userResponse, historyResponse, activityResponse] = await Promise.all([
                UserBackend.getUserInfo(id),
                UserBackend.getListenHistory(id, RECENT_PLAYS, 0),
                UserBackend.getUserActivity(id),
            ]);
            if (!userResponse.ok) {
                console.error("Error fetching user info:", userResponse.error);
                setIsUserMissing(true);
                return;
            }
            setUser(userResponse.data);
            if (historyResponse.ok) setRecentPlays(historyResponse.data);
            else console.error("Failed to fetch listen history:", historyResponse.error);
            if (activityResponse.ok) setActivity(activityResponse.data);
            else console.error("Failed to fetch listening activity:", activityResponse.error);
        }
        fetchProfile();
    }, [id]);

    useEffect(() => {
        async function fetchSummary() {
            const response = await UserBackend.getUserSummary(id, dateRange);
            if (!response.ok) {
                console.error("Failed to fetch listening summary:", response.error);
                return;
            }
            setSummary(response.data);
        }
        fetchSummary();
    }, [id, dateRange]);

    if (isUserMissing) notFound();
    if (!user) return <ProfileSkeleton />;

    return (
        <div className="page-column page-enter pb-[120px]">
            {currentTrack && <CoverSky yt_id={currentTrack.video.watchID} />}
            <ProfileUser user={user} rangeId={rangeId} onRangeChange={setRangeId} />
            <CurrentlyListeningCard
                currentTrack={currentTrack}
                lastPlayed={recentPlays[0] ?? null}
                anchorRef={setHeroElement}
            />
            <ProfileStats summary={summary} />
            <TopMusicShowcase user_handle={id} dateRange={dateRange} rangeId={rangeId} />

            <SectionHeader title="Listening">
                <span>{getRangeDescription(rangeId)}</span>
            </SectionHeader>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <PeakHourPanel summary={summary} username={user.username} />
                <StreakPanel activity={activity} />
            </div>

            <TopArtistShowcase user_handle={id} dateRange={dateRange} rangeId={rangeId} />
            <ListenHistory userId={id} recentPlays={recentPlays} />
            <NowPlayingBar currentTrack={currentTrack} anchor={heroElement} />
        </div>
    );
}

// Every colour role reads --h from the root, so the whole page, navbar included, follows the cover.
// colors.css transitions --h; the hue is unwrapped so the colours never sweep through the whole wheel.
function useDocumentHue(hue: number) {
    const appliedHueRef = useRef<number | null>(null);

    useEffect(() => {
        const nearestHue = findNearestEquivalentHue(appliedHueRef.current ?? hue, hue);
        appliedHueRef.current = nearestHue;
        document.documentElement.style.setProperty("--h", String(nearestHue));
    }, [hue]);

    useEffect(() => {
        return () => {
            document.documentElement.style.removeProperty("--h");
        };
    }, []);
}
