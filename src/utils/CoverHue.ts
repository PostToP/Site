export const VIOLET_HUE = 295;

// The same hue as toHue, moved by whole turns to within 180° of fromHue, so a transition takes the short way round
export function findNearestEquivalentHue(fromHue: number, toHue: number) {
    const shortestDelta = ((((toHue - fromHue) % 360) + 540) % 360) - 180;
    return fromHue + shortestDelta;
}

const SAMPLE_WIDTH = 48;
const SAMPLE_HEIGHT = 27;
const HUE_BINS = 24;
const BIN_DEGREES = 360 / HUE_BINS;
const MIN_CHROMA = 0.04;
const MIN_LIGHTNESS = 0.25;
const MAX_LIGHTNESS = 0.95;
const MIN_BIN_STRENGTH_PER_PIXEL = 0.0005;

// i.ytimg.com answers with access-control-allow-origin: *, so the canvas stays readable.
export async function measureCoverHue(yt_id: string): Promise<number | null> {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.src = `https://i.ytimg.com/vi/${yt_id}/mqdefault.jpg`;
    try {
        await image.decode();
    } catch {
        return null;
    }
    return measureImageHue(image);
}

function measureImageHue(image: HTMLImageElement) {
    const canvas = document.createElement("canvas");
    canvas.width = SAMPLE_WIDTH;
    canvas.height = SAMPLE_HEIGHT;
    const context = canvas.getContext("2d");
    if (!context) return null;
    context.drawImage(image, 0, 0, SAMPLE_WIDTH, SAMPLE_HEIGHT);
    const pixels = context.getImageData(0, 0, SAMPLE_WIDTH, SAMPLE_HEIGHT).data;

    // Each bin sums chroma² as its weight, and a and b weighted the same way for the bin's mean hue
    const binWeights = new Array(HUE_BINS).fill(0);
    const binA = new Array(HUE_BINS).fill(0);
    const binB = new Array(HUE_BINS).fill(0);
    for (let offset = 0; offset < pixels.length; offset += 4) {
        const [lightness, a, b] = convertSrgbToOklab(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
        const chroma = Math.hypot(a, b);
        if (chroma < MIN_CHROMA || lightness < MIN_LIGHTNESS || lightness > MAX_LIGHTNESS) continue;

        const bin = Math.floor(convertRadiansToHue(Math.atan2(b, a)) / BIN_DEGREES) % HUE_BINS;
        const weight = chroma * chroma;
        binWeights[bin] += weight;
        binA[bin] += a * weight;
        binB[bin] += b * weight;
    }

    const {bin, strength} = findStrongestBin(binWeights);
    if (strength / (SAMPLE_WIDTH * SAMPLE_HEIGHT) < MIN_BIN_STRENGTH_PER_PIXEL) return null;

    let sumA = 0;
    let sumB = 0;
    for (const neighbour of [bin - 1, bin, bin + 1]) {
        const wrapped = (neighbour + HUE_BINS) % HUE_BINS;
        sumA += binA[wrapped];
        sumB += binB[wrapped];
    }
    return Math.round(convertRadiansToHue(Math.atan2(sumB, sumA)));
}

// Smooths each bin with its two neighbours, so a hue split across a bin edge still wins
function findStrongestBin(binWeights: number[]) {
    let bestBin = 0;
    let bestStrength = 0;
    for (let bin = 0; bin < HUE_BINS; bin++) {
        const strength =
            binWeights[(bin + HUE_BINS - 1) % HUE_BINS] + binWeights[bin] + binWeights[(bin + 1) % HUE_BINS];
        if (strength > bestStrength) {
            bestStrength = strength;
            bestBin = bin;
        }
    }
    return {bin: bestBin, strength: bestStrength};
}

function convertRadiansToHue(radians: number) {
    return ((radians * 180) / Math.PI + 360) % 360;
}

function convertSrgbChannelToLinear(channel: number) {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

// Björn Ottosson's sRGB to OKLab matrices
function convertSrgbToOklab(red: number, green: number, blue: number): [number, number, number] {
    const linearRed = convertSrgbChannelToLinear(red);
    const linearGreen = convertSrgbChannelToLinear(green);
    const linearBlue = convertSrgbChannelToLinear(blue);
    const l = Math.cbrt(0.4122214708 * linearRed + 0.5363325363 * linearGreen + 0.0514459929 * linearBlue);
    const m = Math.cbrt(0.2119034982 * linearRed + 0.6806995451 * linearGreen + 0.1073969566 * linearBlue);
    const s = Math.cbrt(0.0883024619 * linearRed + 0.2817188376 * linearGreen + 0.6299787005 * linearBlue);
    return [
        0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
        1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
        0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    ];
}
