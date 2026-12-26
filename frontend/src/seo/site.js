// Site-wide constants shared by the browser app and the build-time prerender.
export const SITE_URL = "https://www.noexcusesbadminton.com";
export const SITE_NAME = "NoExcuses Badminton";
export const APP_STORE_URL = "https://apps.apple.com/sg/app/noexcuses-badminton/id6823510583";
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=noexcusesbadminton.app";

export const absoluteUrl = (path) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
