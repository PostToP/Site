import {forwardRef} from "react";
import UserBackend from "@/utils/Backend/UserBackend";
import ListenedCard from "../Card/ListenedCard";
import InfiniteList from "../List/InfiniteList";
import Modal from "../Misc/Modal";

interface ListenHistoryModalProps {
    userId: string;
}

const ListenHistoryModal = forwardRef<any, ListenHistoryModalProps>(({userId}, ref) => {
    return (
        <Modal ref={ref}>
            <div className="border-b border-border p-5 sm:p-6">
                <h2 className="text-2xl font-semibold tracking-[-0.03em]">Listen History</h2>
                <p className="mt-1.5 text-[13px] text-text-secondary">Browse your complete listening history</p>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-3 sm:px-6">
                <InfiniteList
                    key={"no-date"}
                    generator={async offset => {
                        const response = await UserBackend.getListenHistory(userId, 50, offset);
                        if (response.ok) {
                            return response.data;
                        } else {
                            console.error("Failed to fetch listen history:", response.error);
                            return [];
                        }
                    }}
                    elementContainer={ListenedCard}
                />
            </div>
        </Modal>
    );
});

ListenHistoryModal.displayName = "ListenHistoryModal";

export default ListenHistoryModal;
