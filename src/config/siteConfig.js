/**
 * Central site configuration.
 * Replace companyName, contact details, WhatsApp number, social URLs,
 * and form endpoint in this single file to customize the entire website.
 */
export const siteConfig = {
  companyName: 'Atlaz Security Services Pvt Ltd',
  shortName: 'Atlaz Security',
  tagline: 'Security & Facility Management',
  copyrightOwner: 'Atlaz Security Services Pvt Ltd',
  copyrightYear: new Date().getFullYear(),

  contact: {
    phoneDisplay: '+91 9980112442',
    phoneHref: 'tel:+919980112442',
    // Digits only with country code for wa.me integration (no '+' or spaces)
    whatsappNumber: '919980112442',
    whatsappDefaultMessage:
      'Hello, I would like to enquire about your Security & Facility Management services.',
    email: 'shiva.n@atlazworld.com',
    emailHref: 'mailto:shiva.n@atlazworld.com',
    locationShort: 'Taramani, Chennai',
    officeAddress: 'No 8, Perumal Koil Street, Taramani, Chennai',
    workingHours: [
      'Operations & Control Desk: 24/7 Support',
      'Office Hours: Mon – Sat, 9:00 AM – 6:30 PM',
    ],
  },

  /**
   * Optional form backend integration:
   * Set `endpoint` to your Formspree, Web3Forms, or custom API URL
   * (e.g., 'https://formspree.io/f/your-form-id').
   * When left empty (''), the form validates inputs cleanly and switches
   * to a simulated local submission state with a direct WhatsApp/Email option.
   */
  formIntegration: {
    endpoint: '',
    method: 'POST',
  },

  social: [
    { name: 'Facebook', href: '/contact', key: 'facebook' },
    { name: 'Instagram', href: '/contact', key: 'instagram' },
    { name: 'YouTube', href: '/contact', key: 'youtube' },
    { name: 'LinkedIn', href: '/contact', key: 'linkedin' },
  ],
};
