import {forwardRef, useEffect, useImperativeHandle, useState} from "react";

const MOUSE_BACK_BUTTON = 3;

const Modal = forwardRef(
    (
        {
            children,
        }: {
            children: React.ReactNode;
        },
        ref,
    ) => {
        const [isOpen, setIsOpen] = useState(false);

        useImperativeHandle(ref, () => ({
            open: () => setIsOpen(true),
            close: () => setIsOpen(false),
        }));

        useEffect(() => {
            if (!isOpen) return;

            const handleKeyDown = (e: KeyboardEvent) => {
                if (e.key === "Escape") setIsOpen(false);
            };
            // Browsers navigate back on the button's release; cancelling it there closes the modal instead
            const handleMouseUp = (e: MouseEvent) => {
                if (e.button !== MOUSE_BACK_BUTTON) return;
                e.preventDefault();
                setIsOpen(false);
            };
            window.addEventListener("keydown", handleKeyDown);
            window.addEventListener("mouseup", handleMouseUp);
            return () => {
                window.removeEventListener("keydown", handleKeyDown);
                window.removeEventListener("mouseup", handleMouseUp);
            };
        }, [isOpen]);

        if (!isOpen) return null;
        return (
            <button
                type="button"
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
                onClick={() => setIsOpen(false)}>
                <div
                    className="flex h-[90svh] w-[calc(100%-16px)] max-w-[800px] sm:w-[calc(100%-32px)] cursor-default flex-col overflow-hidden rounded-[22px] border border-border bg-surface text-left shadow-[0_24px_60px_oklch(0_0_0/0.55)]"
                    onClick={e => e.stopPropagation()}
                    onKeyDown={e => e.stopPropagation()}
                    role="dialog"
                    aria-modal="true">
                    {children}
                </div>
            </button>
        );
    },
);

export default Modal;
