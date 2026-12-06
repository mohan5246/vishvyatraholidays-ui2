// The enquiry form's extra questions for each service. Ported from the interim site's per-service
// forms (vishvyatra-pages/plugin/assets/js/vy-forms.js config), without the services the client
// dropped. A field's `name` is what the email shows, so it is written as a label.

export type Field = {
  name: string;
  type: 'text' | 'number' | 'date' | 'datetime-local' | 'select' | 'radio';
  required?: boolean;
  options?: string[];
  list?: 'destinations' | 'visa-countries'; // datalist suggestions, free text still allowed
  placeholder?: string;
  min?: number;
  max?: number;
  value?: string | number;
  prefix?: string; // ₹
  future?: boolean; // dates from today on
  width?: 'full' | 'third';
  help?: string;
  showIf?: [string, string]; // [field name, value]
};

export type Rule =
  | { rule: 'sumMin'; fields: string[]; min: number; target: string; message: string }
  | { rule: 'lte'; a: string; b: string; target: string; message: string } // a ≤ b (numbers or dates)
  | { rule: 'requiredIf'; field: string; when: string; equals: string; message: string };

export type Group = {
  id: string;
  needs: string[]; // which "I need help with" chips show this group
  note: string;
  submit: string;
  message?: { label: string; required: boolean; placeholder: string };
  fields: Field[];
  rules?: Rule[];
};

const travellers = (max = 99): Field[] => [
  { name: 'Adults', type: 'number', required: true, min: 0, max, value: 2, width: 'third' },
  { name: 'Children', type: 'number', required: true, min: 0, max, value: 0, width: 'third' },
  { name: 'Elderly travellers', type: 'number', required: true, min: 0, max, value: 0, width: 'third' },
];

export const groups: Group[] = [
  {
    id: 'tour',
    needs: ['International Tours', 'Domestic Tours'],
    note: 'We’ll prepare a quotation for your dates, hotels and group. No price is fixed until our team confirms it.',
    submit: 'Request a Tour Quote',
    fields: [
      { name: 'Destination', type: 'text', required: true, list: 'destinations', placeholder: 'e.g. Bali, Kerala, Europe' },
      { name: 'Preferred travel date', type: 'date', future: true, help: 'Optional' },
      { name: 'Or approximate travel period', type: 'text', placeholder: 'e.g. last week of December' },
      { name: 'Number of travel days', type: 'number', required: true, min: 1, max: 90 },
      { name: 'Preferred hotel category', type: 'radio', required: true, options: ['3-star', '4-star', '5-star'], width: 'full' },
      ...travellers(),
      { name: 'Minimum budget (total)', type: 'number', required: true, min: 0, max: 100000000, prefix: '₹' },
      { name: 'Maximum budget (total)', type: 'number', required: true, min: 0, max: 100000000, prefix: '₹' },
    ],
    rules: [
      { rule: 'sumMin', fields: ['Adults', 'Children', 'Elderly travellers'], min: 1, target: 'Adults', message: 'Please include at least one traveller.' },
      { rule: 'lte', a: 'Minimum budget (total)', b: 'Maximum budget (total)', target: 'Maximum budget (total)', message: 'The maximum budget should be the same as or more than the minimum.' },
    ],
  },
  {
    id: 'visa',
    needs: ['Visa Services'],
    note: 'We’ll confirm the documents you need and our service charge. Embassy, VFS and other third-party fees are separate, and approval is decided by the embassy.',
    submit: 'Send Visa Enquiry',
    fields: [
      { name: 'Destination country', type: 'text', required: true, list: 'visa-countries', placeholder: 'e.g. Schengen (Europe)' },
      { name: 'Visa category / purpose', type: 'select', options: ['Tourist', 'Business', 'Student', 'Employment', 'Medical', 'Conference', 'Journalist', 'Intern', 'Dependent / Family', 'Other'] },
      { name: 'Expected travel date', type: 'date', future: true, help: 'Optional' },
      { name: 'Intended stay (days)', type: 'number', required: true, min: 1, max: 3650 },
      { name: 'Number of applicants', type: 'number', required: true, min: 1, max: 99, value: 1 },
    ],
  },
  {
    id: 'passport',
    needs: ['Passport Issue / Renewal'],
    note: 'For a first enquiry we only need your contact details. Please don’t share passport or Aadhaar numbers, or document images, here.',
    submit: 'Request Passport Help',
    fields: [
      { name: 'Assistance needed', type: 'radio', required: true, options: ['New passport', 'Renewal / reissue', 'Lost or damaged passport'], width: 'full' },
      { name: 'Applicant age category', type: 'select', options: ['Adult (18–59)', 'Minor (below 18)', 'Senior citizen (60+)'] },
      { name: 'Urgency', type: 'select', options: ['Normal', 'Urgent: please advise on Tatkaal'] },
      { name: 'City / location', type: 'text', required: true, placeholder: 'e.g. Puducherry' },
    ],
  },
  {
    id: 'flight',
    needs: ['Flight Booking'],
    note: 'We don’t show live fares on the website. Share your route and dates and we’ll check the options and send you a quote.',
    submit: 'Request Flight Quote',
    fields: [
      { name: 'Trip type', type: 'radio', required: true, options: ['One-way', 'Round-trip'], value: 'One-way', width: 'full' },
      { name: 'From (city or airport)', type: 'text', required: true, placeholder: 'e.g. Chennai (MAA)' },
      { name: 'To (city or airport)', type: 'text', required: true, placeholder: 'e.g. Dubai (DXB)' },
      { name: 'Departure date', type: 'date', required: true, future: true },
      { name: 'Return date', type: 'date', future: true, showIf: ['Trip type', 'Round-trip'] },
      { name: 'Adults (12+ yrs)', type: 'number', required: true, min: 0, max: 9, value: 1, width: 'third' },
      { name: 'Children (2–11 yrs)', type: 'number', required: true, min: 0, max: 9, value: 0, width: 'third' },
      { name: 'Infants (under 2)', type: 'number', required: true, min: 0, max: 9, value: 0, width: 'third' },
      { name: 'Travel class', type: 'select', options: ['Economy', 'Premium Economy', 'Business', 'First'] },
    ],
    rules: [
      { rule: 'sumMin', fields: ['Adults (12+ yrs)', 'Children (2–11 yrs)', 'Infants (under 2)'], min: 1, target: 'Adults (12+ yrs)', message: 'Please include at least one passenger.' },
      { rule: 'lte', a: 'Infants (under 2)', b: 'Adults (12+ yrs)', target: 'Infants (under 2)', message: 'Each infant must travel with an adult.' },
      { rule: 'lte', a: 'Departure date', b: 'Return date', target: 'Return date', message: 'The return date can’t be before the departure date.' },
      { rule: 'requiredIf', field: 'Return date', when: 'Trip type', equals: 'Round-trip', message: 'Please choose a return date.' },
    ],
  },
  {
    id: 'hotel',
    needs: ['Hotel Booking'],
    note: 'Room rates and availability change daily, so we confirm them with you directly.',
    submit: 'Request Hotel Quote',
    fields: [
      { name: 'Destination / city', type: 'text', required: true, list: 'destinations' },
      { name: 'Preferred hotel category', type: 'select', options: ['No preference', 'Budget', '3-star', '4-star', '5-star', 'Resort / villa'] },
      { name: 'Check-in date', type: 'date', required: true, future: true },
      { name: 'Check-out date', type: 'date', required: true, future: true },
      { name: 'Rooms', type: 'number', required: true, min: 1, max: 50, value: 1, width: 'third' },
      { name: 'Adults', type: 'number', required: true, min: 1, max: 200, value: 2, width: 'third' },
      { name: 'Children', type: 'number', required: true, min: 0, max: 200, value: 0, width: 'third' },
      { name: 'Budget per room per night', type: 'number', min: 0, max: 10000000, prefix: '₹', help: 'Optional' },
      { name: 'Meal preference', type: 'select', options: ['No preference', 'Room only', 'Breakfast included', 'Breakfast + dinner', 'All meals'] },
    ],
    rules: [{ rule: 'lte', a: 'Check-in date', b: 'Check-out date', target: 'Check-out date', message: 'Check-out must be after check-in.' }],
  },
  {
    id: 'cab',
    needs: ['Cabs / Vehicle Rentals'],
    note: 'We confirm availability and the fare with you before anything is booked.',
    submit: 'Request Vehicle Quote',
    fields: [
      { name: 'Trip type', type: 'select', required: true, options: ['Local', 'Outstation', 'Airport transfer', 'Other'] },
      { name: 'Vehicle preference', type: 'select', options: ['No preference', 'Hatchback', 'Sedan', 'SUV / MUV (e.g. Innova)', 'Tempo Traveller', 'Mini bus', 'Bus'] },
      { name: 'Pickup location', type: 'text', required: true },
      { name: 'Drop-off location', type: 'text', required: true },
      { name: 'Pickup date & time', type: 'datetime-local', required: true, future: true },
      { name: 'Return date & time', type: 'datetime-local', future: true, help: 'If applicable' },
      { name: 'Number of passengers', type: 'number', required: true, min: 1, max: 60, value: 1 },
      { name: 'Luggage', type: 'text', placeholder: 'e.g. 3 large bags', help: 'Optional' },
    ],
    rules: [{ rule: 'lte', a: 'Pickup date & time', b: 'Return date & time', target: 'Return date & time', message: 'The return must be after the pickup.' }],
  },
  {
    id: 'mice',
    needs: ['MICE / Events'],
    note: 'Tell us about the event and we’ll plan the venue, travel, stay and logistics around it.',
    submit: 'Send Event Enquiry',
    fields: [
      { name: 'Event type', type: 'select', required: true, options: ['Conference / meeting', 'Incentive trip', 'Trade fair / exhibition', 'Destination wedding', 'Corporate offsite', 'Other'] },
      { name: 'Destination / city', type: 'text', list: 'destinations', placeholder: 'If decided' },
      { name: 'Event dates or period', type: 'text', placeholder: 'e.g. mid-March, 3 days' },
      { name: 'Number of guests', type: 'number', required: true, min: 1, max: 5000 },
    ],
  },
  {
    id: 'other',
    needs: ['Others'],
    note: 'Not sure which service fits? Describe what you need and the right person from our team will get back to you.',
    submit: 'Send Enquiry',
    message: { label: 'Describe your requirement', required: true, placeholder: 'What do you need help with?' },
    fields: [
      { name: 'Subject', type: 'select', required: true, options: ['Honeymoon packages', 'Family tours', 'Cruise packages', 'Adventure tours', 'Educational tours', 'Luxury / tailor-made tours', 'Destination wedding', 'Travel insurance', 'General enquiry'] },
      { name: 'Preferred contact method', type: 'radio', required: true, options: ['Phone call', 'WhatsApp', 'Email'], value: 'Phone call' },
    ],
    rules: [{ rule: 'requiredIf', field: 'email', when: 'Preferred contact method', equals: 'Email', message: 'Please enter your email address so we can reply by email.' }],
  },
];

export const defaultMessage = { label: 'Additional requirements', required: false, placeholder: 'Anything else we should know: places, preferences, special needs' };

export const destinationList = [
  // International (from the interim site's list)
  'Bali (Indonesia)', 'Cambodia', 'China', 'Dubai (UAE)', 'Hong Kong', 'Japan', 'Korea', 'Malaysia', 'Singapore', 'Thailand', 'Vietnam',
  'Switzerland', 'United Kingdom (London)', 'France', 'Greece', 'Italy', 'Spain', 'Europe multi-country',
  'Egypt', 'Israel', 'Jordan', 'Oman', 'Qatar', 'Turkey',
  'South Africa', 'Kenya', 'Seychelles', 'Zimbabwe', 'Morocco',
  'USA', 'Canada', 'Alaska', 'Central America', 'South America',
  'Maldives', 'Mauritius', 'Sri Lanka', 'Madagascar', 'Reunion',
  'Australia', 'New Zealand', 'Fiji',
  // India
  'Delhi', 'Agra', 'Jaipur & Rajasthan', 'Varanasi', 'Haridwar & Rishikesh', 'Mussoorie', 'Shimla & Manali', 'Kashmir', 'Ladakh', 'Jim Corbett',
  'Kerala', 'Munnar', 'Ooty', 'Kodaikanal', 'Coorg', 'Wayanad', 'Madurai & Rameswaram', 'Chennai & Mahabalipuram', 'Pondicherry', 'Hyderabad', 'Andaman Islands',
  'Darjeeling', 'Gangtok & Pelling (Sikkim)', 'Meghalaya', 'Assam', 'Odisha (Puri & Konark)', 'Kolkata',
  'Goa', 'Mumbai', 'Pune & Mahabaleshwar', 'Aurangabad (Ajanta & Ellora)', 'Gujarat',
];

export const visaCountries = ['Australia', 'Armenia', 'Bahrain', 'Cambodia', 'Canada', 'Dubai / United Arab Emirates', 'Ethiopia', 'Georgia', 'Hong Kong', 'Jordan', 'Kenya', 'Kuwait', 'Malaysia', 'Myanmar', 'Oman', 'Qatar', 'Schengen (Europe)', 'Singapore', 'Sri Lanka', 'Thailand', 'Turkey', 'United Kingdom', 'USA', 'Vietnam'];
