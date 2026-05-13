const OPTION_DEFAULT = "- choose -";

const DEFAULT_PAINTS = new Set([
    OPTION_DEFAULT,
    "Behr",
    "Benjamin Moore",
    "Dunn-Edwards",
    "Farrow & Ball",
    "Glidden",
    "Miller",
    "Parker",
    "Rodda",
    "Sherwin-Williams",
    "other",
]);

const DEFAULT_QUANTITIES = new Set([
    "- choose -",
    "about a quart",
    "less than a gallon",
    "less than two gallons",
    "less than five gallons",
    "other",
]);

const DEFAULT_SHEENS = new Set([
    "- choose -",
    "flat",
    "eggshell",
    "velvet",
    "semi-gloss",
    "high-gloss",
]);

const DEFAULT_UPLOAD_PHOTO = { preview: "", data: null };

export {
    DEFAULT_PAINTS,
    DEFAULT_SHEENS,
    DEFAULT_QUANTITIES,
    DEFAULT_UPLOAD_PHOTO,
    OPTION_DEFAULT,
};

export const ACCESS_TOKEN_LIFESPAN = 60 * 40;
//The maximum distance I want people to drive to get a half a can of paint
export const MAX_SEARCH_DISTANCE = 20;

export const BASE_URL = "scrap-paint.com";

export const BLANK_PNG_URL = "https://a9px1z1xzy8gf9mf.public.blob.vercel-storage.com/pea57e10a-1b18-400f-b8e5-68ef8b07b819.png"