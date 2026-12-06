// Business facts used across the site. Source: VISHVYATRA_KNOWLEDGE_BASE.md and the old site.
// Items marked (confirm) in the knowledge base are noted here too.

export const site = {
  name: 'VishvYatra Holidays',
  tagline: 'Travel the world with us',
  url: 'https://vishvyatraholidays.com',
  founded: '2019', // registered 2019, operations from 2020 (client, Dec 2026)
  experience: '16+', // years, confirmed by the client (Dec 2026)
  travellers: '2000+', // happy travellers and families (client, Dec 2026)
  phone: { display: '+91 98400 90644', tel: '+919840090644' },
  landline: { display: '0413-2255233', tel: '04132255233' },
  email: 'crs@vishvyatraholidays.com', // public contact address
  enquiryInbox: 'ceo@vishvyatraholidays.com', // receives form enquiries (FormSubmit)
  whatsapp: 'https://wa.me/919840090644?text=Hello%20VishvYatra%20Holidays%2C%20I%20have%20an%20enquiry',
  office: {
    lines: ['311, M.G. Road, Muthialpet', 'Puducherry 605003'],
    landmark: 'Opposite Peter England showroom',
    street: '311, M.G. Road, Muthialpet',
    city: 'Puducherry',
    postcode: '605003',
  },
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/vishvYatra' },
    { label: 'Instagram', href: 'https://www.instagram.com/vishvyatra_holidays' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vishvyatra-holidays-18765320a' },
  ],
};

export type Link = { label: string; href: string };

// Main navigation, mirroring the old menu (old URLs kept).
export const nav = {
  profile: [
    { label: 'About Us', href: '/about-us/' },
    { label: 'Managing Director’s Message', href: '/ceo-managing-director-message/' },
  ],
  services: [
    { label: 'MICE', href: '/mice/' },
    { label: 'Trade Fair', href: '/trade-fair/' },
    { label: 'Destination Wedding', href: '/destination-wedding/' },
    { label: 'Transport', href: '/transport/' },
    { label: 'Visa Services', href: '/visa-services/' },
    { label: 'Passport Services', href: '/passport-services/' },
    { label: 'Air Ticketing', href: '/air-ticketing/' },
    { label: 'Hotel Booking', href: '/hotel-booking/' },
    { label: 'Tailor-Made Tours', href: '/taylor-made-tours/' },
    { label: 'Luxury Tours', href: '/luxury-tours/' },
    { label: 'Travel Insurance', href: '/travel-insurance/' },
  ],
  domestic: [
    { label: 'South India', href: '/south-india-tour-packages/' },
    { label: 'North India', href: '/north-india-tour-packages/' },
    { label: 'East India', href: '/east-india-tour-packages/' },
    { label: 'West India', href: '/west-india-tour-packages/' },
  ],
  international: [
    { label: 'Africa', href: '/africa-tour-packages/' },
    { label: 'America', href: '/america-tour-packages/' },
    { label: 'Asia', href: '/asia-tour-packages/' },
    { label: 'Europe', href: '/europe-tour-packages/' },
    { label: 'Middle East', href: '/middle-east/' },
    { label: 'Island', href: '/island-tour-packages/' },
    { label: 'Pacific', href: '/pacific-tour-packages/' },
  ],
  contact: [
    { label: 'Contact Us', href: '/contact-us/' },
  ],
} satisfies Record<string, Link[]>;
