/**
 * Pocket Ballroom — Site Launch Configuration
 *
 * 1) Open Beta / Public Launch: set GOOGLE_PLAY_URL to your live Google Play Open Beta URL
 *    (https://play.google.com/apps/testing/com.pocketballroom.app) or Play Store listing URL
 *    once approved to link all Android CTAs directly to Google Play.
 * 2) Optional Closed Beta (2-step): set both ANDROID_TESTER_GROUP_URL and ANDROID_PLAY_OPTIN_URL.
 * 3) iOS Waitlist & Studio Form: paste a Formspree endpoint into WAITLIST_ENDPOINT.
 *    When empty, the form shows hello@pocketballroom.com with a Copy button.
 */
window.POCKET_BALLROOM_CONFIG = {
  GOOGLE_PLAY_URL: "",
  ANDROID_TESTER_GROUP_URL: "",
  ANDROID_PLAY_OPTIN_URL: "",
  WAITLIST_ENDPOINT: "",
  CONTACT_EMAIL: "hello@pocketballroom.com",
  PRIVACY_EMAIL: "privacy@pocketballroom.com"
};
