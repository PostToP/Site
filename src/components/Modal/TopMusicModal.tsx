import {forwardRef, useMemo, useState} from "react";
import UserBackend from "@/utils/Backend/UserBackend";
import {buildDateRange, convertDateRangeToFilters, type RangeId} from "@/utils/DateRange";
import MusicCard from "../Card/MusicCard";
import InfiniteList from "../List/InfiniteList";
import DateSelector from "../Misc/DateSelector";
import Modal from "../Misc/Modal";

interface TopMusicModalProps {
    userId: string;
    initialRangeId: RangeId;
}

function convertToTopMusicItem({item}: {item: any}) {
    return <MusicCard music={item} />;
}

const TopMusicModal = forwardRef<any, TopMusicModalProps>(({userId, initialRangeId}, ref) => {
    const [rangeId, setRangeId] = useState<RangeId>(initialRangeId);
    const dateRange = useMemo(() => buildDateRange(rangeId), [rangeId]);

    return (
        <Modal ref={ref}>
            <div className="border-b border-border p-5 sm:p-6">
                <h2 className="text-2xl font-semibold tracking-[-0.03em]">Top Tracks</h2>
                <p className="mt-1.5 text-[13px] text-text-secondary">Explore your most played tracks</p>
            </div>

            <div className="border-b border-border px-4 py-4 sm:px-6">
                <DateSelector value={rangeId} onChange={setRangeId} />
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-3">
                <InfiniteList
                    key={rangeId}
                    generator={async offset => {
                        const response = await UserBackend.getUserTopMusic(userId, {
                            ...convertDateRangeToFilters(dateRange),
                            limit: 50,
                            offset,
                        });
                        if (response.ok) {
                            return response.data;
                        } else {
                            console.error("Failed to fetch top music:", response.error);
                            return [];
                        }
                    }}
                    elementContainer={convertToTopMusicItem}
                />
            </div>
        </Modal>
    );
});

TopMusicModal.displayName = "TopMusicModal";

export default TopMusicModal;
