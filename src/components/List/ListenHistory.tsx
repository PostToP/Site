import {useRef} from "react";
import type {ListenedMusic} from "../Card/ListenedCard";
import ListenedCard from "../Card/ListenedCard";
import SectionHeader from "../Misc/SectionHeader";
import ListenHistoryModal from "../Modal/ListenHistoryModal";

export default function ListenHistory({userId, recentPlays}: {userId: string; recentPlays: ListenedMusic[]}) {
    const modalRef = useRef<any>(null);
    const columnLength = Math.ceil(recentPlays.length / 2);

    return (
        <section>
            <SectionHeader title="Recent">
                <button
                    type="button"
                    className="-my-3 cursor-pointer py-3 hover:text-text"
                    onClick={() => modalRef.current.open()}>
                    See all
                </button>
            </SectionHeader>
            {recentPlays.length === 0 ? (
                <p className="text-text-secondary">Nothing played yet.</p>
            ) : (
                <div className="glass grid grid-cols-1 gap-x-7 px-5 py-3 sm:grid-cols-2 sm:px-6">
                    <ul>
                        {recentPlays.slice(0, columnLength).map(music => (
                            <ListenedCard
                                key={music.listened_at}
                                item={music}
                                viewTransitionName={buildRecentPlayTransitionName(music)}
                            />
                        ))}
                    </ul>
                    <ul className="border-t border-border sm:border-0">
                        {recentPlays.slice(columnLength).map(music => (
                            <ListenedCard
                                key={music.listened_at}
                                item={music}
                                viewTransitionName={buildRecentPlayTransitionName(music)}
                            />
                        ))}
                    </ul>
                </div>
            )}
            <ListenHistoryModal ref={modalRef} userId={userId} />
        </section>
    );
}

// Each row keeps its own name, so a new play slides the others down instead of the list redrawing
function buildRecentPlayTransitionName(music: ListenedMusic) {
    return `recent-${music.yt_id}-${Date.parse(music.listened_at)}`;
}
