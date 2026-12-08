// True when the site runs inside the Android app (TWA) or as an installed app.
// Play Store rules forbid ads that redirect users or imitate system messages, so the popunder and
// Social Bar are not shown there. The app opens "/?source=app"; Chrome also sends an android-app://
// referrer. The flag is kept for the visit, because later pages lose both.
export function inApp(): boolean {
  try {
    if (new URLSearchParams(window.location.search).get("source") === "app" || document.referrer.startsWith("android-app://")) {
      sessionStorage.setItem("bn_app", "1");
    }
    return sessionStorage.getItem("bn_app") === "1" || window.matchMedia("(display-mode: standalone)").matches;
  } catch {
    return false;
  }
}
