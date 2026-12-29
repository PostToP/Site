import {useState} from "react";

const COPIED_LABEL_MS = 2000;

// The text is read on click, so it can depend on the page's URL
export default function CopyButton({
    label,
    copiedLabel,
    readText,
}: {
    label: string;
    copiedLabel: string;
    readText: () => string;
}) {
    const [shownLabel, setShownLabel] = useState(label);

    async function copyText() {
        try {
            await navigator.clipboard.writeText(readText());
            setShownLabel(copiedLabel);
        } catch (error) {
            console.error("Failed to copy to the clipboard:", error);
            setShownLabel("Couldn't copy");
        }
        setTimeout(() => setShownLabel(label), COPIED_LABEL_MS);
    }

    return (
        <button type="button" className="button-secondary" onClick={copyText} aria-live="polite">
            {shownLabel}
        </button>
    );
}
