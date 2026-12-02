// Where every "email us" button on the site sends people. Set this once.
export const CONTACT_EMAIL = '';

export const mailto = (subject) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

export const MAIL = {
  contact: mailto('ParkPal'),
  pilot: mailto('ParkPal 30-day pilot'),
  ios: mailto('ParkPal for iOS: early access'),
  android: mailto('ParkPal for Android: early access'),
};
