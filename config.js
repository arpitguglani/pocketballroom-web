/**
 * Pocket Ballroom — Site Launch Configuration
 *
 * 1) Closed Beta (2-step self-serve): paste your Google Group URL and Play Console
 *    closed-testing opt-in URL below to turn "Join Android Beta" into a 2-step instant install.
 * 2) Public Launch: flip GOOGLE_PLAY_URL to your live Play Store URL to switch all
 *    Android buttons directly to "Get it on Google Play".
 * 3) iOS Waitlist & Studio Form: paste a Formspree endpoint (or Cloudflare Worker /waitlist URL)
 *    into WAITLIST_ENDPOINT. When empty, the form shows hello@pocketballroom.com with a Copy button.
 */
window.POCKET_BALLROOM_CONFIG = {
  GOOGLE_PLAY_URL: "",
  ANDROID_TESTER_GROUP_URL: "",
  ANDROID_PLAY_OPTIN_URL: "",
  WAITLIST_ENDPOINT: "",
  CONTACT_EMAIL: "hello@pocketballroom.com",
  PRIVACY_EMAIL: "privacy@pocketballroom.com",
  SOCIAL: {
    instagram: "https://instagram.com/pocketballroom",
    tiktok: "https://tiktok.com/@pocketballroom",
    youtube: "https://youtube.com/@pocketballroom",
    x: "https://x.com/pocketballroom"
  }
};
