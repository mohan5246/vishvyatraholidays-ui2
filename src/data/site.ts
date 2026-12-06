// Business facts used across the site. Source: VISHVYATRA_KNOWLEDGE_BASE.md and the old site.
// Items marked (confirm) in the knowledge base are noted here too.

export const site = {
  name: 'VishvYatra Holidays',
  tagline: 'Travel the world with us',
  url: 'https://vishvyatraholidays.com',
  founded: '2020-02-09',
  experience: '16+', // years, as the old home page states (confirm)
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
  // Branches shown in contact panels: the two in the old Contact menu (confirm which are active).
  branches: [
    {
      city: 'Chennai',
      href: '/chennai-branch/',
      address: 'Prajna’s Amethyst, Flat F4, Plot 7 & 8, Sri Padmavathy Nagar, Manapakkam Main Rd, Kolapakkam, Chennai 600122',
    },
    {
      city: 'Tiruvannamalai',
      href: '/tiruvannamalai-branch/',
      address: '5, First Floor, Shanthi Nilayam, Thendral Nagar, Vengikkal, Tiruvannamalai 606604',
    },
  ],
};

// Every branch page the old site had (old URLs kept). `listed` = shown in contact panels.
export const branchPages = [
  {
    slug: 'chennai-branch', city: 'Chennai', listed: true,
    lines: ['Prajna’s Amethyst, Flat F4, First Floor', 'Plot 7 & 8, Sri Padmavathy Nagar', 'Manapakkam Main Road, Kolapakkam', 'Chennai 600122'],
    map: 'Prajna%27s+Amethyst+Sri+Padmavathy+Nagar+Manapakkam+Main+Road+Kolapakkam+Chennai+600122',
  },
  {
    slug: 'tiruvannamalai-branch', city: 'Tiruvannamalai', listed: true,
    lines: ['5, First Floor, Shanthi Nilayam', 'Thendral Nagar, Vengikkal', 'Tiruvannamalai 606604'],
    map: 'Shanthi+Nilayam+Thendral+Nagar+Vengikkal+Tiruvannamalai+606604',
  },
  {
    slug: 'madurai-branch', city: 'Madurai', listed: false,
    lines: ['No. 6/7, Muthu Nagar, NH44 (Four Way Track)', 'Near Ram Motors, Nagamalai Puthukottai', 'Madurai 625019'],
    map: 'Muthu+Nagar+Nagamalai+Puthukottai+Madurai+625019',
  },
  {
    slug: 'trivandrum-branch', city: 'Trivandrum', listed: false,
    lines: ['Vadakkeveettil Boatclub, Viraly', 'Uchakkada', 'Trivandrum 695506'],
    map: 'Uchakkada+Trivandrum+695506',
  },
];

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
    { label: 'Forex', href: '/forex-trading-services/' },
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
    { label: 'Chennai Branch', href: '/chennai-branch/' },
    { label: 'Tiruvannamalai Branch', href: '/tiruvannamalai-branch/' },
  ],
} satisfies Record<string, Link[]>;
