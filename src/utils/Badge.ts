import {Backend} from "./Backend/Backend";
import {buildProfilePath} from "./links";

// The layouts GET /user/:handle/now-playing.svg accepts in ?layout=; classic is its default
export const BADGE_LAYOUTS = [
    {id: "classic", label: "Classic"},
    {id: "wide", label: "Wide"},
    {id: "tall", label: "Tall"},
    {id: "square", label: "Square"},
    {id: "pill", label: "Pill"},
] as const;

export type BadgeLayout = (typeof BADGE_LAYOUTS)[number]["id"];

export function buildBadgeUrl(handle: string, layout: BadgeLayout) {
    const url = `${Backend._server}/user/${encodeURIComponent(handle)}/now-playing.svg`;
    return layout === "classic" ? url : `${url}?layout=${layout}`;
}

// The badge links to the profile, so a click on it in a README opens the live page
export function buildBadgeMarkdown(handle: string, username: string, layout: BadgeLayout, siteOrigin: string) {
    const profileUrl = `${siteOrigin}${buildProfilePath(handle)}`;
    // Brackets in a username would end the Markdown link text early
    const altText = `${username.replace(/[[\]]/g, "")} on PostToP`;
    return `[![${altText}](${buildBadgeUrl(handle, layout)})](${profileUrl})`;
}
