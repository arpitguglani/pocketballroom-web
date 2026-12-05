/**
 * Pocket Ballroom — Site Launch Configuration
 *
 * 1) Open Beta / Public Launch: set GOOGLE_PLAY_URL to your live Google Play Open Beta URL
 *    (https://play.google.com/apps/testing/com.pocketballroom.app) or Play Store listing URL
 *    once approved to link all Android CTAs directly to Google Play.
 *    Keep GOOGLE_PLAY_IS_BETA: true during Open Beta ("Join the beta on Google Play" / "Join Beta");
 *    set to false at public launch ("Get it on Google Play" / "Get the App").
 * 2) Waitlist & Studio Form: submits seamlessly from the on-page modal straight into the
 *    "Pocket Ballroom — Waitlist & Beta Signups" Google Form & linked Google Sheet
 *    (with email notifications enabled for new responses).
 */
window.POCKET_BALLROOM_CONFIG = {
  GOOGLE_PLAY_URL: "",
  GOOGLE_PLAY_IS_BETA: true,
  GOOGLE_FORM: {
    actionUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfUkJm5BbfKwU_bcGKtQKBa43pR4Q71WVxQsOgi0oKPONFyHQ/formResponse",
    viewUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfUkJm5BbfKwU_bcGKtQKBa43pR4Q71WVxQsOgi0oKPONFyHQ/viewform",
    entries: {
      email: "entry.255632549",
      platform: "entry.539207688",
      notes: "entry.84791340"
    }
  },
  WAITLIST_ENDPOINT: "",
  CONTACT_EMAIL: "hello@pocketballroom.com",
  PRIVACY_EMAIL: "privacy@pocketballroom.com"
};
