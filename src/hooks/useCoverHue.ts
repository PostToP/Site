import {useEffect, useState} from "react";
import {measureCoverHue} from "@/utils/CoverHue";

const hueByYtId = new Map<string, number | null>();

export async function loadCoverHue(yt_id: string) {
    const cachedHue = hueByYtId.get(yt_id);
    if (cachedHue !== undefined) return cachedHue;
    const measuredHue = await measureCoverHue(yt_id);
    hueByYtId.set(yt_id, measuredHue);
    return measuredHue;
}

export function useCoverHue(yt_id: string | null) {
    const [hue, setHue] = useState<number | null>(yt_id ? (hueByYtId.get(yt_id) ?? null) : null);

    useEffect(() => {
        if (!yt_id) {
            setHue(null);
            return;
        }

        let isCurrent = true;
        loadCoverHue(yt_id).then(measuredHue => {
            if (isCurrent) setHue(measuredHue);
        });
        return () => {
            isCurrent = false;
        };
    }, [yt_id]);

    return hue;
}
