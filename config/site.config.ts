export const SITE_CONFIG = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || 'Epoxy Master Academy Assam',
  shortMark: 'EA',
  tagline: 'The Most Trusted Epoxy Training Academy In India',
  courseTagline: 'The most trusted epoxy training academy',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '6292023336',
  whatsappMessage: "I'm interested in the course",
  get whatsappUrl() {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(this.whatsappMessage)}`;
  },
  phone: process.env.NEXT_PUBLIC_PHONE || '+91 95646 57943',
  email: process.env.NEXT_PUBLIC_EMAIL || 'epoxymasterkolkata@gmail.com',
  address: process.env.NEXT_PUBLIC_ADDRESS || 'Rajarhat, Newtown, Action Area III, Kolkata, West Bengal 700135',
  shopUrl: 'https://epoxymasterindia.com/products',
  serviceCallbackUrl: 'https://epoxymasteracademy.com/service-request',
  recaptchaSiteKey: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || '',
} as const;
