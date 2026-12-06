// Display names and boarding-pass codes for every destination page (old URL slugs).
// `code` is the main airport (IATA) and `city` the city it serves: used only for the
// MAA → XXX boarding-pass motif, never as a statement about routing.

export type Place = { name: string; code: string; city: string };

export const places: Record<string, Place> = {
  // Regions
  'africa-tour-packages': { name: 'Africa', code: 'JNB', city: 'Johannesburg' },
  'america-tour-packages': { name: 'America', code: 'JFK', city: 'New York' },
  'asia-tour-packages': { name: 'Asia', code: 'SIN', city: 'Singapore' },
  'europe-tour-packages': { name: 'Europe', code: 'CDG', city: 'Paris' },
  'middle-east': { name: 'Middle East', code: 'DXB', city: 'Dubai' },
  'island-tour-packages': { name: 'Islands', code: 'MLE', city: 'Malé' },
  'pacific-tour-packages': { name: 'Pacific', code: 'SYD', city: 'Sydney' },
  // India
  'south-india-tour-packages': { name: 'South India', code: 'COK', city: 'Kochi' },
  'north-india-tour-packages': { name: 'North India', code: 'DEL', city: 'Delhi' },
  'east-india-tour-packages': { name: 'East India', code: 'CCU', city: 'Kolkata' },
  'west-india-tour-packages': { name: 'West India', code: 'BOM', city: 'Mumbai' },
  // Africa
  'south-africa-tour-packages': { name: 'South Africa', code: 'CPT', city: 'Cape Town' },
  'kenya-tour-packages': { name: 'Kenya', code: 'NBO', city: 'Nairobi' },
  'seychelles-tour-packages': { name: 'Seychelles', code: 'SEZ', city: 'Mahé' },
  'zimbabwe-tour-packages': { name: 'Zimbabwe', code: 'VFA', city: 'Victoria Falls' },
  'morocco-tour-packages': { name: 'Morocco', code: 'RAK', city: 'Marrakech' },
  // America
  'alaska-tour-packages': { name: 'Alaska', code: 'ANC', city: 'Anchorage' },
  'canada-tour-packages': { name: 'Canada', code: 'YYZ', city: 'Toronto' },
  'central-america-tour-packages': { name: 'Central America', code: 'SJO', city: 'San José' },
  'south-america-tour-packages': { name: 'South America', code: 'LIM', city: 'Lima' },
  'usa-tour-packages': { name: 'USA', code: 'JFK', city: 'New York' },
  // Asia
  'bali-tour-packages': { name: 'Bali', code: 'DPS', city: 'Denpasar' },
  'cambodia-tour-packages': { name: 'Cambodia', code: 'REP', city: 'Siem Reap' },
  'china-tour-packages': { name: 'China', code: 'PEK', city: 'Beijing' },
  'dubai-tour-packages': { name: 'Dubai', code: 'DXB', city: 'Dubai' },
  'hong-kong-tour-packages': { name: 'Hong Kong', code: 'HKG', city: 'Hong Kong' },
  'japan-tour-packages': { name: 'Japan', code: 'NRT', city: 'Tokyo' },
  'korea-tour-packages': { name: 'South Korea', code: 'ICN', city: 'Seoul' },
  'malaysia-tour-packages': { name: 'Malaysia', code: 'KUL', city: 'Kuala Lumpur' },
  'singapore-tour-packages': { name: 'Singapore', code: 'SIN', city: 'Singapore' },
  'philippines-tour-packages': { name: 'Philippines', code: 'MNL', city: 'Manila' },
  'indonesia-tour-packages': { name: 'Indonesia', code: 'CGK', city: 'Jakarta' },
  'vietnam-tour-packages': { name: 'Vietnam', code: 'HAN', city: 'Hanoi' },
  'thailand-tour-packages': { name: 'Thailand', code: 'BKK', city: 'Bangkok' },
  // Europe
  'swiss-tour-packages': { name: 'Switzerland', code: 'ZRH', city: 'Zurich' },
  'london-tour-packages': { name: 'London', code: 'LHR', city: 'London' },
  'greece-tour-packages': { name: 'Greece', code: 'ATH', city: 'Athens' },
  'italy-tour-packages': { name: 'Italy', code: 'FCO', city: 'Rome' },
  'spain-tour-packages': { name: 'Spain', code: 'MAD', city: 'Madrid' },
  'france-tour-packages': { name: 'France', code: 'CDG', city: 'Paris' },
  'germany-tour-packages': { name: 'Germany', code: 'FRA', city: 'Frankfurt' },
  'netherland-tour-packages': { name: 'Netherlands', code: 'AMS', city: 'Amsterdam' },
  'sweden-tour-packages': { name: 'Sweden', code: 'ARN', city: 'Stockholm' },
  'croatia-tour-packages': { name: 'Croatia', code: 'ZAG', city: 'Zagreb' },
  'greenland-tour-packages': { name: 'Greenland', code: 'SFJ', city: 'Kangerlussuaq' },
  'ireland-tour-packages': { name: 'Ireland', code: 'DUB', city: 'Dublin' },
  'iceland-tour-packages': { name: 'Iceland', code: 'KEF', city: 'Reykjavík' },
  'bulgaria-tour-packages': { name: 'Bulgaria', code: 'SOF', city: 'Sofia' },
  'hungary-tour-packages': { name: 'Hungary', code: 'BUD', city: 'Budapest' },
  'denmark-tour-packages': { name: 'Denmark', code: 'CPH', city: 'Copenhagen' },
  'slovakia-tour-packages': { name: 'Slovakia', code: 'BTS', city: 'Bratislava' },
  'belgium-tour-packages': { name: 'Belgium', code: 'BRU', city: 'Brussels' },
  'united-kingdom-tour-packages': { name: 'United Kingdom', code: 'LHR', city: 'London' },
  'norway-tour-packages': { name: 'Norway', code: 'OSL', city: 'Oslo' },
  // Middle East
  'egypt-tour-packages': { name: 'Egypt', code: 'CAI', city: 'Cairo' },
  'israel-tour-packages': { name: 'Israel', code: 'TLV', city: 'Tel Aviv' },
  'jordan-tour-packages': { name: 'Jordan', code: 'AMM', city: 'Amman' },
  'oman-tour-packages': { name: 'Oman', code: 'MCT', city: 'Muscat' },
  'qatar-tour-packages': { name: 'Qatar', code: 'DOH', city: 'Doha' },
  'uae-tour-packages': { name: 'UAE', code: 'AUH', city: 'Abu Dhabi' },
  'turkey-tour-packages': { name: 'Turkey', code: 'IST', city: 'Istanbul' },
  // Islands
  'madagascar-tour-packages': { name: 'Madagascar', code: 'TNR', city: 'Antananarivo' },
  'maldives-tour-packages': { name: 'Maldives', code: 'MLE', city: 'Malé' },
  'mauritius-tour-packages': { name: 'Mauritius', code: 'MRU', city: 'Port Louis' },
  'reunion-tour-packages': { name: 'Réunion', code: 'RUN', city: 'Saint-Denis' },
  'sri-lanka-tour-packages': { name: 'Sri Lanka', code: 'CMB', city: 'Colombo' },
  // Pacific
  'australia-tour-packages': { name: 'Australia', code: 'SYD', city: 'Sydney' },
  'fiji-tour-packages': { name: 'Fiji', code: 'NAN', city: 'Nadi' },
  'new-zealand-tour-packages': { name: 'New Zealand', code: 'AKL', city: 'Auckland' },
};
