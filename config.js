/**
 * Pocket Ballroom — Site Launch Configuration
 *
 * 1) Open Beta / Public Launch: set GOOGLE_PLAY_URL to your live Google Play Open Beta URL
 *    (https://play.google.com/apps/testing/com.pocketballroom.app) or Play Store listing URL
 *    once approved to link all Android CTAs directly to Google Play.
 *    Keep GOOGLE_PLAY_IS_BETA: true during Open Beta ("Join the beta on Google Play" / "Join Beta");
 *    set to false at public launch ("Get it on Google Play" / "Get the App").
 * 2) iOS Waitlist & Studio Form: paste a Formspree endpoint (or Worker /waitlist URL) into
 *    WAITLIST_ENDPOINT. When empty, the modal hides the form and shows direct contact with a Copy button.
 */
window.POCKET_BALLROOM_CONFIG = {
  GOOGLE_PLAY_URL: "",
  GOOGLE_PLAY_IS_BETA: true,
  WAITLIST_ENDPOINT: "",
  CONTACT_EMAIL: "hello@pocketballroom.com",
  PRIVACY_EMAIL: "privacy@pocketballroom.com"
};
