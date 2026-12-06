/**
 * Site-wide brand settings. This is a reusable jewellery demo: change the values
 * here to re-brand the whole site for a different business.
 * Contact details are placeholders and nothing on this site processes orders or payments.
 */
export const site = {
  name: 'The Jewellery Studio',
  /** Short line shown above the homepage headline. */
  tagline: 'Fine Jewellery, Handcrafted',
  founded: 2009,
  /** Placeholder WhatsApp number in international format, digits only. Replace before any real use. */
  whatsappNumber: '15550100000',
  email: 'hello@jewellerystudio.example',
  phoneDisplay: '+1 555 010 0000',
  address: ['The Jewellery Studio', '12 Example Street', 'Your City, Country'],
  hours: [
    { days: 'Monday – Friday', time: '10:00 – 19:00' },
    { days: 'Saturday', time: '11:00 – 18:00' },
    { days: 'Sunday', time: 'By appointment' },
  ],
  currency: 'USD',
  locale: 'en-US',
  demoNotice: 'Demo website. Products and content are illustrative. No orders or payments are processed.',
} as const;

export const navLinks = [
  { to: '/shop', label: 'Shop' },
  { to: '/collections', label: 'Collections' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
] as const;
