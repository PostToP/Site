import {useState} from "react";

// The blurred cover glowing behind the top of the profile. A new cover fades in over the previous one, which is
// dropped once the fade ends; a view transition would paint the glow above the page instead of behind it.
export default function CoverSky({yt_id}: {yt_id: string}) {
    const [layerYtIds, setLayerYtIds] = useState([yt_id]);
    if (layerYtIds.at(-1) !== yt_id) setLayerYtIds([...layerYtIds.slice(-1), yt_id]);

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[820px] overflow-hidden [mask-image:radial-gradient(50%_100%_at_50%_0%,#000_35%,transparent)]">
            {layerYtIds.map(layerYtId => (
                <div
                    key={layerYtId}
                    onAnimationEnd={() => setLayerYtIds([layerYtId])}
                    className="cover-sky-enter absolute inset-[-120px] bg-cover bg-center opacity-[0.38] blur-[110px] saturate-[1.6]"
                    style={{backgroundImage: `url(https://i.ytimg.com/vi/${layerYtId}/mqdefault.jpg)`}}
                />
            ))}
        </div>
    );
}
