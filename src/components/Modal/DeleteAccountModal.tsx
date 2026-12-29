import {useState} from "react";

// Deleting a user cascades to every listened row on the server, so the handle must be typed to confirm
export default function DeleteAccountModal({
    isOpen,
    handle,
    listenedHours,
    onClose,
    onConfirm,
}: {
    isOpen: boolean;
    handle: string;
    listenedHours: number | null;
    onClose: () => void;
    onConfirm: () => void;
}) {
    const [typedHandle, setTypedHandle] = useState("");

    if (!isOpen) return null;

    const isConfirmed = typedHandle === handle;
    const historyLabel =
        listenedHours === null
            ? "your whole listening history"
            : `your whole listening history (${listenedHours.toLocaleString()} h)`;

    function closeModal() {
        setTypedHandle("");
        onClose();
    }

    function confirmDeletion() {
        onConfirm();
        closeModal();
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/** biome-ignore lint/a11y/noStaticElementInteractions: the dialog's own Cancel button is the keyboard path */}
            {/** biome-ignore lint/a11y/useKeyWithClickEvents: the dialog's own Cancel button is the keyboard path */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeModal} />
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="delete-account-title"
                className="z-10 w-[calc(100%-32px)] max-w-md rounded-[22px] border border-border bg-surface p-6">
                <h2 id="delete-account-title" className="text-2xl font-semibold tracking-[-0.03em]">
                    Delete @{handle}?
                </h2>
                <p className="mt-1.5 text-text-secondary">
                    This deletes your account, your public profile and {historyLabel}. It cannot be undone.
                </p>
                <div className="mt-5 flex flex-col gap-1.5">
                    <label htmlFor="delete-account-handle" className="field-label">
                        Type {handle} to confirm
                    </label>
                    <input
                        id="delete-account-handle"
                        className="field-input"
                        value={typedHandle}
                        onChange={event => setTypedHandle(event.target.value)}
                        autoComplete="off"
                    />
                </div>
                <div className="mt-7 flex justify-end gap-2.5">
                    <button type="button" className="button-secondary" onClick={closeModal}>
                        Cancel
                    </button>
                    <button
                        type="button"
                        disabled={!isConfirmed}
                        className="button-primary bg-danger text-background"
                        onClick={confirmDeletion}>
                        Delete account
                    </button>
                </div>
            </div>
        </div>
    );
}
