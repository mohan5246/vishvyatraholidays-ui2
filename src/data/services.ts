// Copy for the service, side-line and trip-theme pages. Rewritten for UI 2.0 (the old pages read like
// encyclopaedia definitions). Old URLs kept. Photos: `media` = folder in media.json, `hero`/`strip` = names
// in it; `photo` = a file in src/assets/photos when the old page had none.

export type Point = { t: string; l: string };
export type Service = {
  slug: string;
  kind: 'service' | 'side' | 'theme';
  title: string;
  short: string; // name in menus and cards
  icon: string;
  kicker: string;
  lede: string;
  meta: string;
  need: string; // enquiry chip
  intro: string[];
  offersTitle: string;
  offers: Point[];
  steps?: Point[];
  media?: string;
  hero?: string;
  photo?: string;
  strip?: [string, string][];
  stripTitle?: string;
  extra?: { title: string; items: string[] };
  confirm?: string; // internal note for the client list (not shown)
};

const tourSteps: Point[] = [
  { t: 'Tell us the idea', l: 'Where, when, how many and the budget band. A rough idea is enough to start.' },
  { t: 'Get a day-wise plan', l: 'We send an itinerary with hotels, transfers and sightseeing, and a clear quote.' },
  { t: 'Adjust until it fits', l: 'Swap a hotel, add a night, drop a city. The plan changes, not your trip.' },
  { t: 'Travel with a phone number', l: 'Tickets, vouchers and visas in one folder, and a person to call while you are away.' },
];

export const services: Service[] = [
  // ---------------- Core services ----------------
  {
    slug: 'mice', kind: 'service', title: 'MICE & Events', short: 'MICE & Events', icon: 'mice',
    kicker: 'Meetings · Incentives · Conferences · Events',
    lede: 'Dealer meets, incentive trips, conferences and celebrations, planned and run by one team from the first venue visit to the last airport drop.',
    meta: 'MICE and event management from Puducherry: dealer meets, incentive tours, conferences, exhibitions, product launches and celebrations, with travel, stay and stage handled together.',
    need: 'MICE / Events',
    intro: [
      'A company event is a travel problem first: forty people from six cities need to land on the same day, sleep in the same hotel and be in the hall by nine. We have been moving groups for years, so we start there and build the event on top.',
      'One coordinator owns your brief. Flights, rooms, venue, stage, sound, food and the evening programme are booked and checked by the same team, and you get one invoice.',
    ],
    offersTitle: 'What we run',
    offers: [
      { t: 'Meetings and dealer meets', l: 'Venue, AV, seating plans, delegate kits and transfers for one day or three.' },
      { t: 'Incentive trips', l: 'Reward tours for your top performers, in India or abroad, with group flights and visas.' },
      { t: 'Conferences', l: 'Registration desk, hall set-up, speaker travel and stay, breakout rooms and catering.' },
      { t: 'Exhibitions and trade shows', l: 'Stall travel for your team and the logistics around the show. See Trade Fair.' },
      { t: 'Product launches and award nights', l: 'Stage, backdrop, lights, sound, anchors, DJ and live music.' },
      { t: 'Weddings and family functions', l: 'Venue selection, décor, catering, photography, makeup and traditional arrangements.' },
    ],
    steps: [
      { t: 'Brief', l: 'Headcount, dates, cities people fly from, budget and the purpose of the event.' },
      { t: 'Recce and proposal', l: 'Two or three venues with costed options, travel plan and a running order.' },
      { t: 'Booking and rehearsal', l: 'Group tickets, rooming list, vendors confirmed, and a run-through before the day.' },
      { t: 'On the day', l: 'Our coordinators at the airport, the hotel desk and the hall until the last guest leaves.' },
    ],
    media: 'mice', hero: 'mice-services',
    stripTitle: 'Recent formats',
    strip: [['meeting', 'Meetings'], ['incentives', 'Incentive trips'], ['conference', 'Conferences'], ['exhibition', 'Exhibitions'], ['award-meet', 'Award nights'], ['live-music-stage', 'Live music']],
    extra: { title: 'Event services we also arrange', items: ['Catering', 'Stage backdrop', 'Wedding and flower decoration', 'Photography, videography and drone camera', 'Bridal and groom makeup', 'Return gifts', 'Iyer arrangements', 'Melam and vathiyam', 'Welcome girls', 'Theme birthday parties', 'DJ, sound and lights', 'Venue selection'] },
  },
  {
    slug: 'trade-fair', kind: 'service', title: 'Trade Fair Travel', short: 'Trade Fair', icon: 'fair',
    kicker: 'Exhibitions in India and abroad',
    lede: 'Visit or exhibit at a trade fair without losing a week to logistics: business visas, flights, hotels near the venue and local transport, booked as one plan.',
    meta: 'Trade fair travel packages: business visas, flights, hotels near the exhibition centre and transfers for visitors and exhibitors from Tamil Nadu and Puducherry.',
    need: 'MICE / Events',
    intro: [
      'Hotels near a big exhibition centre sell out months ahead and prices climb as the show approaches. We book early, block rooms for your team and keep the paperwork moving so the visa is in hand before the tickets go up.',
      'Whether you are a visitor walking the halls or an exhibitor with a stall, we plan the days around the show timings and the meetings you have fixed.',
    ],
    offersTitle: 'What is included',
    offers: [
      { t: 'Business visa support', l: 'Invitation letters, forms and appointments, checked before submission.' },
      { t: 'Group flights', l: 'Fares for the whole delegation, with extra baggage for samples where needed.' },
      { t: 'Hotels near the venue', l: 'Rooms blocked early, close to the halls or on a direct metro line.' },
      { t: 'Daily transfers', l: 'Hotel to venue and back, plus airport pick-up and drop.' },
      { t: 'Fair registration help', l: 'Visitor badges and exhibitor formalities where the organiser allows it.' },
      { t: 'A day for sightseeing', l: 'Add a city tour or a short holiday before or after the show.' },
    ],
    steps: tourSteps,
    media: 'trade-fair', hero: 'trade-fair-services',
    strip: [['trade-fairs', 'Exhibition halls'], ['trade-fair-2', 'Stalls'], ['trade-fair-1', 'Visitors']],
  },
  {
    slug: 'destination-wedding', kind: 'service', title: 'Destination Weddings', short: 'Destination Wedding', icon: 'rings',
    kicker: 'Weddings away from home',
    lede: 'A palace in Udaipur, a beach in Goa or a resort in Thailand. We bring both families there, house them, feed them and run the three days so you can attend your own wedding.',
    meta: 'Destination wedding planners from Puducherry: venues in Goa, Udaipur, Jaipur, Jodhpur, Jim Corbett and Thailand, with guest travel, stay, décor and ceremonies arranged.',
    need: 'MICE / Events',
    intro: [
      'A destination wedding is a group tour with a ceremony in the middle. Guests fly in from different cities, need rooms that match the budget and want to know where to be and when. That part is our trade.',
      'We shortlist venues to your guest count and budget, then handle travel, rooms, décor, food, photography and the rituals your families follow.',
    ],
    offersTitle: 'What we arrange',
    offers: [
      { t: 'Venue shortlist', l: 'Palaces, beach resorts, hill properties and banquet halls that fit your numbers.' },
      { t: 'Guest travel and stay', l: 'Group fares, airport welcome, room allocation and a help desk for guests.' },
      { t: 'Décor and stage', l: 'Mandap, flowers, lights and the reception stage.' },
      { t: 'Ceremonies', l: 'Priests, melam and the traditions of both families, arranged with care.' },
      { t: 'Food', l: 'Menus for each function, including regional cooks where you want them.' },
      { t: 'Photography and film', l: 'Photographers, videographers and drone cameras.' },
    ],
    steps: tourSteps,
    media: 'destination-wedding', hero: 'wedding-ceremony',
    stripTitle: 'Favourite venues',
    strip: [['goa', 'Goa'], ['udaipur', 'Udaipur'], ['jaipur', 'Jaipur'], ['jodhpur', 'Jodhpur'], ['jimcorbett', 'Jim Corbett'], ['thailand', 'Thailand']],
  },
  {
    slug: 'transport', kind: 'service', title: 'Transport & Vehicle Rentals', short: 'Transport', icon: 'car',
    kicker: 'Cars, tempo travellers and coaches',
    lede: 'A sedan for the airport run, a tempo traveller for the family temple trip or a fleet of Volvo coaches for a school tour, with drivers who know the route.',
    meta: 'Cab and vehicle rental in Puducherry and Chennai: sedans, SUVs, tempo travellers, mini buses and Volvo coaches with drivers for tours, pilgrimages, weddings and events.',
    need: 'Cabs / Vehicle Rentals',
    intro: [
      'Most of our tours start on the road, so we keep a set of operators we trust for every size of group. You tell us the headcount and the route; we send the right vehicle and a driver with the trip sheet in hand.',
      'Hire for a day, a week or a full tour. Outstation trips, airport and railway transfers, weddings and corporate events are all covered.',
    ],
    offersTitle: 'Vehicles available',
    offers: [
      { t: 'Sedans and SUVs', l: 'For airport runs, business travel and small families.' },
      { t: 'Tempo travellers', l: '12 to 17 seats. The usual choice for family and temple trips.' },
      { t: 'Mini buses', l: '20 to 35 seats for wedding parties and office outings.' },
      { t: 'Volvo and luxury coaches', l: 'Air-conditioned coaches for school, college and corporate groups.' },
      { t: 'Airport and railway transfers', l: 'Chennai, Puducherry, Bengaluru, Trichy, Madurai and Kochi.' },
      { t: 'Outstation tours', l: 'Multi-day hire with a driver, including hill stations and pilgrim circuits.' },
    ],
    media: 'transport', hero: 'volvo-coaches',
    strip: [['tempotraveller', 'Tempo traveller'], ['minibuses', 'Mini bus'], ['small-volvo-bus', 'Volvo mini coach'], ['car', 'Sedan']],
  },
  {
    slug: 'visa-services', kind: 'service', title: 'Visa Services', short: 'Visa Services', icon: 'visa',
    kicker: 'Tourist, business, student and more',
    lede: 'We read the checklist, fill the forms, book the appointment and check every page before it goes in, so a missing document does not cost you the trip.',
    meta: 'Visa assistance from Puducherry for tourist, business, student, employment, medical and conference visas: document checklists, forms, appointments and submission.',
    need: 'Visa Services',
    intro: [
      'Visa rules change often and every embassy has its own checklist. Most refusals come from small things: a bank statement that is too short, a photo with the wrong background, a hotel booking that does not match the itinerary.',
      'We prepare your file against the current checklist, book the biometric appointment and tell you exactly what to carry. Booking your tour with us? The visa is part of the plan.',
    ],
    offersTitle: 'Visa types we handle',
    offers: [
      { t: 'Tourist visa', l: 'For holidays and family visits, including Schengen, UK, USA, Australia and Asia.' },
      { t: 'Business visa', l: 'For meetings, trade fairs and client visits.' },
      { t: 'Student visa', l: 'For admissions abroad, with the financial documents checked.' },
      { t: 'Employment visa', l: 'For job offers abroad, as the destination rules allow.' },
      { t: 'Medical visa', l: 'For treatment abroad, with the hospital letters in order.' },
      { t: 'Conference, intern and journalist visas', l: 'For the less common categories, with the specific papers each needs.' },
    ],
    steps: [
      { t: 'Check', l: 'We confirm the visa type and send the current checklist for your country.' },
      { t: 'Prepare', l: 'We fill the forms and review every document before submission.' },
      { t: 'Submit', l: 'Appointment booked; we tell you what to carry and what to expect.' },
      { t: 'Track', l: 'We follow the application and let you know the moment it moves.' },
    ],
    media: 'visa-services', hero: 'visa-services',
    strip: [['tourist-visa', 'Tourist'], ['business-visa', 'Business'], ['students-visa', 'Student'], ['medical-visa', 'Medical']],
  },
  {
    slug: 'passport-services', kind: 'service', title: 'Passport Services', short: 'Passport Services', icon: 'visa',
    kicker: 'New passports and renewals',
    lede: 'New passport, renewal, minor passport or Tatkaal: we fill the application, book the PSK slot and check your documents so the appointment goes through the first time.',
    meta: 'Passport application help in Puducherry: fresh passports, renewals, minors and Tatkaal, with online forms, PSK appointment booking and a document check.',
    need: 'Passport Issue / Renewal',
    intro: [
      'A passport appointment goes wrong when one document is missing or a name is spelt differently on two certificates. We go through your papers before the day so you are not sent back from the counter.',
      'Bring us your old passport or your ID and address proofs. We fill the form online, pay the fee with you and book the nearest Passport Seva Kendra slot.',
    ],
    offersTitle: 'What we help with',
    offers: [
      { t: 'Fresh passport', l: 'First passport for adults, with the right address and birth proofs.' },
      { t: 'Renewal and re-issue', l: 'Expired or full passports, change of address or name.' },
      { t: 'Minor passports', l: 'For children, with the parents’ consent forms.' },
      { t: 'Tatkaal', l: 'When you need it fast, with the extra documents Tatkaal requires.' },
      { t: 'Appointment booking', l: 'PSK and POPSK slots in Puducherry, Chennai and nearby.' },
      { t: 'Police verification follow-up', l: 'We tell you what to expect and what to keep ready.' },
    ],
    photo: 'trip-group-castle',
  },
  {
    slug: 'air-ticketing', kind: 'service', title: 'Air Ticketing', short: 'Air Ticketing', icon: 'plane',
    kicker: 'Domestic and international flights',
    lede: 'Fares compared across airlines, the routing that saves you a night, group bookings and date changes handled by a person you can call.',
    meta: 'Flight booking from Puducherry and Chennai: domestic and international air tickets, group fares, student and senior fares, date changes and cancellations.',
    need: 'Flight Booking',
    intro: [
      'A cheaper fare is not always the better ticket. We look at the layover, baggage, the arrival time and what a date change will cost you, then recommend the one that fits the trip.',
      'Groups, families and travellers with special requests (wheelchair, infant, extra baggage, meals) get the details sorted at booking, not at the airport.',
    ],
    offersTitle: 'What we book',
    offers: [
      { t: 'Domestic flights', l: 'All major Indian airlines, from Chennai, Puducherry and nearby airports.' },
      { t: 'International flights', l: 'Through the best connection for your city and dates.' },
      { t: 'Group fares', l: 'For families, school and corporate groups and pilgrimages.' },
      { t: 'Student and senior fares', l: 'With the extra baggage and flexibility those fares allow.' },
      { t: 'Changes and cancellations', l: 'We handle the airline, the fare difference and the refund.' },
      { t: 'Web check-in and seats', l: 'Seats together, meals and special assistance requested in advance.' },
    ],
    media: 'air-ticketing', hero: 'airticketing',
    strip: [['air-tickets-2', 'Group travel'], ['air-ticket-1', 'International'], ['air-ticket-3', 'Domestic']],
  },
  {
    slug: 'hotel-booking', kind: 'service', title: 'Hotel Booking', short: 'Hotel Booking', icon: 'bed',
    kicker: 'Rooms in India and abroad',
    lede: 'From a clean family room near the temple to a sea-view suite in the Maldives: rooms chosen for location and comfort, confirmed in writing.',
    meta: 'Hotel booking in India and abroad: budget, mid-range and luxury hotels, resorts and homestays, family rooms and group blocks, with written confirmation.',
    need: 'Hotel Booking',
    intro: [
      'We pick hotels the way you would if you had been there: close to what you came to see, with rooms that fit your family and food you can eat.',
      'Book a room on its own or as part of a tour. Group blocks for weddings, events and school trips are confirmed with a rooming list in advance.',
    ],
    offersTitle: 'What we arrange',
    offers: [
      { t: 'Budget to luxury', l: 'Clean budget hotels, good mid-range properties and five-star resorts.' },
      { t: 'Family rooms', l: 'Connecting rooms, extra beds and rooms that sleep four.' },
      { t: 'Resorts and homestays', l: 'Hill stations, beaches, backwaters and plantations.' },
      { t: 'Group blocks', l: 'Rooms held together for weddings, events and tours.' },
      { t: 'Vegetarian and Jain food', l: 'Hotels that can serve what you eat, checked before booking.' },
      { t: 'International hotels', l: 'Matched to your visa itinerary and the sightseeing plan.' },
    ],
    photo: 'trip-honeymoon-room',
  },
  {
    slug: 'forex-trading-services', kind: 'service', title: 'Forex for Travel', short: 'Forex', icon: 'forex',
    kicker: 'Currency and forex cards',
    lede: 'Foreign currency and prepaid forex cards for your trip, arranged before you fly, with the amount planned against your itinerary.',
    meta: 'Travel forex from Puducherry: foreign currency notes and prepaid forex cards for holidays, study and business travel, arranged through authorised dealers.',
    need: 'Others',
    confirm: 'The old Forex page described currency trading. Rewritten here as travel currency and forex cards; confirm with the client what they actually offer and through which authorised dealer.',
    intro: [
      'How much cash should you carry, and how much on a card? It depends on where you are going and what is already paid for. We work it out from your itinerary so you do not carry too much or run short.',
      'Currency and forex cards are arranged through authorised money changers, at the rate of the day, with the documents the rules require.',
    ],
    offersTitle: 'What we arrange',
    offers: [
      { t: 'Foreign currency notes', l: 'US dollars, euros, pounds, dirhams, baht and more.' },
      { t: 'Prepaid forex cards', l: 'Multi-currency cards that are safer than carrying cash.' },
      { t: 'Students abroad', l: 'Forex for tuition, living costs and the first weeks abroad.' },
      { t: 'Business travel', l: 'Currency for trade fairs and meetings abroad.' },
    ],
    media: 'forex-trading-services', hero: 'forex',
  },
  {
    slug: 'taylor-made-tours', kind: 'service', title: 'Tailor-Made Tours', short: 'Tailor-Made Tours', icon: 'checkbox',
    kicker: 'Your dates, your pace, your places',
    lede: 'Start from one of our 450+ itineraries or a blank page. We build the trip around your dates, your budget and the way your family travels.',
    meta: 'Tailor-made holidays from Puducherry: custom itineraries in India and abroad, planned around your dates, budget, pace, food and the people travelling.',
    need: 'International Tours',
    intro: [
      'Every itinerary on this site is a starting point. Travelling with parents who cannot climb? Want three nights in one city instead of one night in three? Need vegetarian food every day? Tell us and we rebuild the plan.',
      'Tailor-made does not mean expensive. It means nothing in the trip is there because it came in the package.',
    ],
    offersTitle: 'What you can change',
    offers: [
      { t: 'Dates and duration', l: 'Any start date, any length, around your holidays.' },
      { t: 'Pace', l: 'Slow days for elders and children, packed days for those who want them.' },
      { t: 'Hotels', l: 'Budget, mid-range or luxury, city centre or quiet.' },
      { t: 'Food', l: 'Vegetarian, Jain and Indian meals arranged where possible.' },
      { t: 'Private or group', l: 'Your own car and guide, or join a group departure.' },
      { t: 'Add-ons', l: 'A temple visit, a cooking class, a show, a day at the beach.' },
    ],
    steps: tourSteps,
    photo: 'trip-rocks',
  },
  {
    slug: 'luxury-tours', kind: 'service', title: 'Luxury Tours', short: 'Luxury Tours', icon: 'star',
    kicker: 'Fine hotels, private cars, no queues',
    lede: 'Palace stays, overwater villas, private guides and business-class flights, put together by people who check every detail before you arrive.',
    meta: 'Luxury holidays from Puducherry: palace hotels, overwater villas, private transfers and guides, cruises and premium flights in India and abroad.',
    need: 'International Tours',
    intro: [
      'Luxury is mostly the absence of friction: a car at the door, a guide who knows when to leave you alone, a room with the view you were promised.',
      'We plan luxury trips in India and abroad with handpicked hotels and private services, and stay on call while you travel.',
    ],
    offersTitle: 'What a luxury trip includes',
    offers: [
      { t: 'Handpicked hotels', l: 'Palace hotels in Rajasthan, overwater villas in the Maldives, boutique stays in Europe.' },
      { t: 'Private transfers', l: 'Chauffeur-driven cars from arrival to departure.' },
      { t: 'Private guides', l: 'Expert guides who work to your timing.' },
      { t: 'Premium flights', l: 'Business and first-class options and lounge access.' },
      { t: 'Cruises', l: 'Suites and balcony cabins on ocean and river cruises.' },
      { t: 'Celebrations', l: 'Anniversaries and honeymoons with a little extra arranged.' },
    ],
    steps: tourSteps,
    photo: 'trip-boat',
  },
  {
    slug: 'travel-insurance', kind: 'service', title: 'Travel Insurance', short: 'Travel Insurance', icon: 'checkbox',
    kicker: 'Cover for the trip',
    lede: 'Medical cover abroad, trip cancellation and lost baggage, arranged with the tour so you meet the visa requirement and travel protected.',
    meta: 'Travel insurance with your tour: overseas medical cover, trip cancellation, baggage and passport loss, including the cover Schengen visas require.',
    need: 'Others',
    intro: [
      'Several visas, including Schengen, require travel insurance before they are issued. Beyond the rule, one hospital visit abroad can cost more than the whole holiday.',
      'We arrange a policy from a licensed insurer that matches your destination, age and trip length, and explain what it covers before you buy.',
    ],
    offersTitle: 'What a policy can cover',
    offers: [
      { t: 'Medical emergencies abroad', l: 'Hospital treatment and evacuation.' },
      { t: 'Trip cancellation and delay', l: 'When plans change for covered reasons.' },
      { t: 'Baggage', l: 'Lost or delayed baggage.' },
      { t: 'Passport loss', l: 'Help and costs for a replacement.' },
      { t: 'Senior citizens and students', l: 'Policies for older travellers and long stays abroad.' },
    ],
    media: 'insurance-investments', hero: 'travel-insurance',
  },

  // ---------------- Side lines (one page each) ----------------
  {
    slug: 'overseas-education', kind: 'side', title: 'Overseas Education', short: 'Overseas Education', icon: 'visa',
    kicker: 'Study abroad guidance',
    lede: 'Guidance for students who want to study abroad: choosing the country and course, applications, student visa and the journey there.',
    meta: 'Study abroad guidance from Puducherry: MBBS, engineering and other courses in the UK, USA, Canada, Australia, Europe and Asia, with student visas and travel.',
    need: 'Others',
    confirm: 'Confirm the client still offers overseas education guidance, and which countries and courses to list.',
    intro: [
      'Studying abroad starts with the right country and course for your marks, budget and plans. We help students and parents compare options, prepare the application and get the student visa.',
      'Because we are a travel company, the flights, forex and the first days in a new city are part of the same plan.',
    ],
    offersTitle: 'How we help',
    offers: [
      { t: 'Country and course choice', l: 'MBBS, engineering, management, nursing and more.' },
      { t: 'Applications', l: 'Help with forms, documents and deadlines.' },
      { t: 'Student visa', l: 'Financial documents, forms and appointments.' },
      { t: 'Travel and forex', l: 'Student fares, extra baggage, forex cards and insurance.' },
    ],
    media: 'overseas-education', hero: 'vishvyatraholidays-study-abroad',
    extra: { title: 'Countries students ask us about', items: ['Australia', 'Austria', 'Canada', 'China', 'Cyprus', 'Czech Republic', 'Denmark', 'Finland', 'France', 'Germany', 'Hungary', 'Ireland', 'Italy', 'Japan', 'Kazakhstan', 'Lithuania', 'Malaysia', 'Netherlands', 'New Zealand', 'Philippines', 'Poland', 'Singapore', 'Spain', 'Sweden', 'Switzerland', 'UAE', 'UK', 'USA', 'Vietnam'] },
  },
  {
    slug: 'security-service', kind: 'side', title: 'Security Services', short: 'Security Service', icon: 'checkbox',
    kicker: 'Manned security',
    lede: 'Trained security staff for offices, residences, events and functions, arranged through our partner agency.',
    meta: 'Security services in Puducherry: trained guards for offices, apartments, events and weddings, arranged by VishvYatra Holidays.',
    need: 'Others',
    confirm: 'The old Security Service page names "Arun Security Service". Confirm the partner and whether this service is still offered.',
    intro: [
      'Large events and functions need people at the gate as much as at the stage. We arrange trained security staff for events we manage and for clients who need guarding on its own.',
    ],
    offersTitle: 'Where we deploy',
    offers: [
      { t: 'Events and weddings', l: 'Crowd and entry management, VIP and stage security.' },
      { t: 'Offices and shops', l: 'Day and night guards.' },
      { t: 'Apartments and residences', l: 'Gate security and visitor logs.' },
    ],
    media: 'security-service', hero: 'security',
  },
  {
    slug: 'packers-movers', kind: 'side', title: 'Packers & Movers', short: 'Packers & Movers', icon: 'car',
    kicker: 'Home and office shifting',
    lede: 'Packing, loading, transport and unpacking for home and office moves within the city and across states.',
    meta: 'Packers and movers in Puducherry and Chennai: household and office shifting, packing, loading, transport and vehicle carriers.',
    need: 'Others',
    confirm: 'Confirm Packers & Movers is still offered and in which cities.',
    intro: [
      'Moving house is a trip for everything you own. We arrange packing with the right materials, a truck sized to the load and a team to unpack at the other end.',
    ],
    offersTitle: 'What we move',
    offers: [
      { t: 'Household shifting', l: 'Local and interstate moves, packed room by room.' },
      { t: 'Office relocation', l: 'Furniture, files and equipment, moved over a weekend.' },
      { t: 'Vehicle transport', l: 'Cars and two-wheelers carried safely.' },
      { t: 'Storage', l: 'Short-term storage between homes, where available.' },
    ],
    media: 'packers-movers', hero: 'packersmovers',
    strip: [['truck-1', 'Loading'], ['truck-2', 'Transport'], ['truck-3', 'Delivery']],
  },
  {
    slug: 'insurance-investments', kind: 'side', title: 'Insurance & Investments', short: 'Insurance & Investments', icon: 'checkbox',
    kicker: 'Insurance guidance',
    lede: 'Health, life, motor, home and travel insurance, explained plainly and arranged with licensed insurers.',
    meta: 'Insurance guidance in Puducherry: health, life, motor, home, fire and travel insurance arranged with licensed insurers.',
    need: 'Others',
    confirm: 'Confirm which insurers or licences this is offered through, and whether investments are still part of it.',
    intro: [
      'We help families and businesses pick the right cover and arrange it with licensed insurers. Travel insurance for our tour guests is the most common, but we can guide you on other policies too.',
    ],
    offersTitle: 'Types of cover',
    offers: [
      { t: 'Health insurance', l: 'For individuals, families and senior citizens.' },
      { t: 'Life insurance', l: 'Term and savings plans.' },
      { t: 'Motor insurance', l: 'Cars and two-wheelers.' },
      { t: 'Home and fire insurance', l: 'For houses, shops and offices.' },
      { t: 'Travel insurance', l: 'For trips in India and abroad.' },
    ],
    media: 'insurance-investments', hero: 'insurance',
    strip: [['health-insure', 'Health'], ['motor-insurance', 'Motor'], ['life-insurance', 'Life'], ['fire-insurance', 'Fire']],
  },

  // ---------------- Trip themes ----------------
  {
    slug: 'honey-moon-packages', kind: 'theme', title: 'Honeymoon Packages', short: 'Honeymoon', icon: 'rings',
    kicker: 'For two',
    lede: 'Houseboats in Alleppey, snow in Gulmarg, overwater villas in the Maldives. Honeymoons planned around quiet rooms, easy days and a little extra on arrival.',
    meta: 'Honeymoon packages from Puducherry and Chennai: Kerala, Munnar, Ooty, Kashmir, Andaman, Goa, Maldives, Bali, Greece and more, planned for couples.',
    need: 'International Tours',
    intro: [
      'A honeymoon should not feel like a sightseeing marathon. We plan fewer hotel changes, later starts and rooms with a view, then add the touches that make it yours: a candlelight dinner, a flower bed, a private transfer.',
    ],
    offersTitle: 'What we add for couples',
    offers: [
      { t: 'Honeymoon rooms', l: 'Room decoration, cake or a candlelight dinner where the hotel offers it.' },
      { t: 'Private transfers', l: 'Your own car, not a shared coach.' },
      { t: 'Gentle pace', l: 'Fewer hotel changes and free afternoons.' },
    ],
    media: 'honey-moon-packages', hero: 'honeymoon-1',
    stripTitle: 'Where couples go',
    strip: [['kerala-honey-moon', 'Kerala'], ['munnar-honey-moon', 'Munnar'], ['kashmir-honey-moon', 'Kashmir'], ['andaman-honey-moon', 'Andaman'], ['maldives-honey-moon', 'Maldives'], ['greece-honey-moon', 'Greece']],
  },
  {
    slug: 'family-tours', kind: 'theme', title: 'Family Tours', short: 'Family', icon: 'checkbox',
    kicker: 'Three generations, one plan',
    lede: 'Trips that work for grandparents and children at the same time: sensible days, rooms together, food everyone eats and theme parks for the young ones.',
    meta: 'Family tour packages from Puducherry: holidays in India and abroad planned for children and elders, with family rooms, Indian food and theme parks.',
    need: 'International Tours',
    intro: [
      'Travelling as a family means planning for the slowest walker and the youngest eater. We choose hotels with family rooms, keep travel days short and mix sightseeing with time at the pool or the park.',
    ],
    offersTitle: 'What we plan for',
    offers: [
      { t: 'Family rooms', l: 'Connecting rooms or rooms that sleep four.' },
      { t: 'Elders', l: 'Lifts, short walks and wheelchair help where needed.' },
      { t: 'Children', l: 'Theme parks, zoos, aquariums and beach days.' },
    ],
    media: 'family-tours', hero: 'family-trips',
  },
  {
    slug: 'cruise-packages', kind: 'theme', title: 'Cruise Packages', short: 'Cruise', icon: 'jet',
    kicker: 'At sea',
    lede: 'Cordelia cruises from Chennai, Kochi and Mumbai to Sri Lanka, Lakshadweep and Goa, and ocean and river cruises abroad, with the cabin chosen for you.',
    meta: 'Cruise packages from Chennai, Kochi and Mumbai: Cordelia cruises to Sri Lanka, Lakshadweep and Goa, plus international ocean and river cruises.',
    need: 'International Tours',
    intro: [
      'A cruise is the easiest holiday for a mixed group: one booking, one cabin, meals and entertainment on board and a new port each morning. We help you pick the sailing and the right cabin for the budget.',
    ],
    offersTitle: 'Cabins',
    offers: [
      { t: 'Interior', l: 'The best value for those who spend the day on deck.' },
      { t: 'Ocean view', l: 'A window on the sea.' },
      { t: 'Balcony', l: 'Your own outdoor space.' },
      { t: 'Suites', l: 'More room, priority boarding and extras.' },
    ],
    media: 'cruise-packages', hero: 'cruise-packages',
    stripTitle: 'Ports and cabins',
    strip: [['cordelia-cruise', 'Cordelia'], ['chennai', 'Chennai'], ['lakshadweep', 'Lakshadweep'], ['srilanka', 'Sri Lanka'], ['balcony', 'Balcony cabin'], ['suite', 'Suite']],
  },
  {
    slug: 'adventure-tours', kind: 'theme', title: 'Adventure Tours', short: 'Adventure', icon: 'jet',
    kicker: 'Out of the comfort zone',
    lede: 'Safaris, treks, glacier walks and river rafting, with operators we have vetted and a plan that matches your fitness.',
    meta: 'Adventure tours from Puducherry: safaris in Kenya, glacier walks in Iceland, treks in the Himalayas, rafting, paragliding and wildlife trips.',
    need: 'International Tours',
    intro: [
      'Adventure should be exciting, not risky. We use licensed local operators, plan acclimatisation days where they matter and tell you honestly how hard each day will be.',
    ],
    offersTitle: 'Kinds of adventure',
    offers: [
      { t: 'Safaris', l: 'Kenya, South Africa and India’s national parks.' },
      { t: 'Treks and hikes', l: 'Himalayan treks and easy hill walks.' },
      { t: 'Water and air', l: 'Rafting, snorkelling, diving and paragliding.' },
    ],
    media: 'adventure-tours', hero: 'adventure-tours',
  },
  {
    slug: 'educational-tours', kind: 'theme', title: 'Educational Tours', short: 'Educational', icon: 'checkbox',
    kicker: 'For schools and colleges',
    lede: 'Industrial visits, heritage circuits and science trips for school and college groups, with safe coaches, checked hotels and staff on call.',
    meta: 'Educational tours for schools and colleges from Puducherry and Tamil Nadu: industrial visits, heritage tours, science centres and study trips abroad.',
    need: 'Domestic Tours',
    intro: [
      'A study tour has two jobs: teach something and bring every student home safe. We plan both, with coaches we trust, hotels checked for groups, meals arranged and our staff reachable all day.',
    ],
    offersTitle: 'Popular trips',
    offers: [
      { t: 'Industrial visits', l: 'Factories, ports and research centres, booked with permissions.' },
      { t: 'Heritage circuits', l: 'Hampi, Mahabalipuram, Thanjavur, Delhi–Agra–Jaipur.' },
      { t: 'Science and space', l: 'Science centres, planetariums and ISRO visitor centres.' },
      { t: 'Abroad', l: 'Singapore, Malaysia and Europe study tours.' },
    ],
    media: 'educational-tours', hero: 'edcational',
  },
];

export const service = (slug: string) => services.find((s) => s.slug === slug);
export const coreServices = services.filter((s) => s.kind === 'service');
export const sideLines = services.filter((s) => s.kind === 'side');
export const themes = services.filter((s) => s.kind === 'theme');
