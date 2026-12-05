/**
 * Pocket Ballroom — Site Launch Configuration
 *
 * 1) Open Beta / Public Launch: set GOOGLE_PLAY_URL to your live Google Play Open Beta URL
 *    (https://play.google.com/apps/testing/com.pocketballroom.app) or Play Store listing URL
 *    once approved to link all Android CTAs directly to Google Play.
 *    Keep GOOGLE_PLAY_IS_BETA: true during Open Beta ("Join the beta on Google Play" / "Join Beta");
 *    set to false at public launch ("Get it on Google Play" / "Get the App").
 * 2) Waitlist & Studio Form: wired to FormSubmit AJAX (forwards submissions straight to
 *    hello@pocketballroom.com after one-time email confirmation). You can also swap in a
 *    FormSubmit alias, Formspree URL, or Worker /waitlist endpoint anytime.
 */
window.POCKET_BALLROOM_CONFIG = {
  GOOGLE_PLAY_URL: "",
  GOOGLE_PLAY_IS_BETA: true,
  WAITLIST_ENDPOINT: "https://formsubmit.co/ajax/hello@pocketballroom.com",
  CONTACT_EMAIL: "hello@pocketballroom.com",
  PRIVACY_EMAIL: "privacy@pocketballroom.com"
};
