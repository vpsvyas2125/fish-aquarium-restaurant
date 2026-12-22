/**
 * Fish Aquarium Restaurant - Configuration
 * Single source of truth for deploy-time values.
 * Replace these before publishing.
 */

window.FISH_AQUARIUM_CONFIG = {
  // Restaurant contact - REPLACE WITH OWNER'S CONFIRMED DETAILS
  whatsappNumber: '919398770547',          // Full international format, no + or spaces
  phoneDisplay: '+91 93987 70547',          // Human-readable format for display
  googleMapsUrl: 'https://maps.app.goo.gl/e9yVX2kM4XXW34u78',
  mapsLinkText: 'Open in Google Maps',

  // Restaurant info
  name: 'Fish Aquarium Restaurant',
  location: '@ Nagu World',
  address: 'Full street address to be confirmed',
  hours: '11:00 AM – 11:00 PM',
  closingDay: 'Weekly closing day to be confirmed',

  // Business
  currency: 'INR',
  currencySymbol: '₹',

  // Feature flags
  enableCartPersistence: true,
  enableAnalytics: false,  // Set true and add Plausible/Umami script if needed
};