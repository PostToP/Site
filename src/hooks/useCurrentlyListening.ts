import {useEffect, useState} from "react";
import type {ListenedMusic} from "@/components/Card/ListenedCard";
import {preloadYoutubeThumbnail, ThumbnailQuality} from "@/components/Misc/YoutubeThumbnail";
import createPostTopLiveSocket from "@/utils/Backend/PosttopLiveSocket";
import type {NERResult} from "@/utils/NER";
import {updateWithViewTransition} from "@/utils/ViewTransition";
import {loadCoverHue} from "./useCoverHue";

export interface NowPlaying {
    userId: number;
    video: Video | null;
    listeningData: ListeningData | null;
}

export interface Video {
    watchID: string;
    title: string;
    artist: Artist;
    duration: number;
    coverImage: string;
    isMusic: IsMusic;
    NER: NERResult | null;
}

export interface Artist {
    name: string;
    handle: string;
}

export interface IsMusic {
    is_music: boolean;
    reviewed: boolean;
}

export interface ListeningData {
    currentTime: number;
    status: VideoStatus;
    updatedAt: string;
}

export enum VideoStatus {
    STARTED = 0,
    PLAYING = 1,
    PAUSED = 2,
    ENDED = 3,
}

export interface CurrentTrack {
    video: Video;
    listeningData: ListeningData;
    position_seconds: number;
    is_running: boolean;
}

const TICK_MS = 1000;
const COVER_PRELOAD_TIMEOUT_MS = 1500;

// The server sends a snapshot on connect, then every change; video is null while nothing is playing.
// A new track is shown once its cover and hue are loaded, so the hero crossfades into a finished picture.
// A play the server records is handed over with the next shown update, so Recent and the hero change in one transition.
export function useCurrentlyListening(
    handle: string,
    onListenRecorded: (play: ListenedMusic) => void,
): CurrentTrack | null {
    const [nowPlaying, setNowPlaying] = useState<NowPlaying | null>(null);
    const [nowMs, setNowMs] = useState(() => Date.now());

    useEffect(() => {
        let isCurrent = true;
        let shownWatchID: string | null = null;
        let latestUpdate: NowPlaying | null = null;
        let recordedPlays: ListenedMusic[] = [];
        let isPreloading = false;

        function applyLatestUpdate() {
            setNowPlaying(latestUpdate);
            setNowMs(Date.now());
            for (const play of recordedPlays) onListenRecorded(play);
            recordedPlays = [];
        }

        async function showLatestUpdate() {
            const nextWatchID = latestUpdate?.video?.watchID ?? null;
            if (nextWatchID === shownWatchID && recordedPlays.length === 0) {
                applyLatestUpdate();
                return;
            }

            isPreloading = true;
            if (nextWatchID) await preloadTrackCover(nextWatchID);
            isPreloading = false;
            if (!isCurrent) return;

            shownWatchID = latestUpdate?.video?.watchID ?? null;
            updateWithViewTransition(applyLatestUpdate);
        }

        function handleVideoUpdate(update: NowPlaying) {
            latestUpdate = update;
            if (!isPreloading) showLatestUpdate();
        }

        function handleListenRecorded(play: ListenedMusic) {
            recordedPlays.push(play);
            if (!isPreloading) showLatestUpdate();
        }

        const liveSocket = createPostTopLiveSocket(handle);
        liveSocket.onVideoUpdate(handleVideoUpdate);
        liveSocket.onListenRecorded(handleListenRecorded);
        liveSocket.connect();
        return () => {
            isCurrent = false;
            liveSocket.disconnect();
        };
    }, [handle, onListenRecorded]);

    const video = nowPlaying?.video ?? null;
    const listeningData = nowPlaying?.listeningData ?? null;
    const is_running = listeningData ? isPlaybackRunning(listeningData) : false;

    useEffect(() => {
        if (!is_running) return;
        const interval = setInterval(() => setNowMs(Date.now()), TICK_MS);
        return () => clearInterval(interval);
    }, [is_running]);

    if (!video || !listeningData) return null;

    const position_seconds = calculatePositionSeconds(video, listeningData, nowMs);
    return {video, listeningData, position_seconds, is_running};
}

function isPlaybackRunning(listeningData: ListeningData) {
    return listeningData.status === VideoStatus.PLAYING || listeningData.status === VideoStatus.STARTED;
}

function calculatePositionSeconds(video: Video, listeningData: ListeningData, nowMs: number) {
    const secondsSinceUpdate = isPlaybackRunning(listeningData)
        ? (nowMs - new Date(listeningData.updatedAt).getTime()) / 1000
        : 0;
    return Math.min(video.duration, Math.max(0, listeningData.currentTime + secondsSinceUpdate));
}

async function preloadTrackCover(watchID: string) {
    const preload = Promise.all([loadCoverHue(watchID), preloadYoutubeThumbnail(watchID, ThumbnailQuality.HIGH)]);
    const timeout = new Promise(resolve => setTimeout(resolve, COVER_PRELOAD_TIMEOUT_MS));
    await Promise.race([preload, timeout]);
}
