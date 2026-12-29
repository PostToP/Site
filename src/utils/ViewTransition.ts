import {flushSync} from "react-dom";

export function updateWithViewTransition(update: () => void) {
    const isMotionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("startViewTransition" in document) || isMotionReduced) {
        update();
        return;
    }
    document.startViewTransition(() => flushSync(update));
}
