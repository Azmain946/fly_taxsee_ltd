export const DESTINATIONS = [
  {
    id: 'coxs-bazar',
    name: "Cox's Bazar & Inani",
    tagline: "World's Longest Sea Beach",
    region: 'Coastal',
    to: 'CXB_INANI',
    image: '/images/heli-coast.jpg',
    description:
      'Land directly at beachfront resorts along Marine Drive. Skip the 10-hour road trip and reach the sea in just over an hour.',
  },
  {
    id: 'sreemangal',
    name: 'Sreemangal & Sylhet',
    tagline: 'Tea Capital of Bangladesh',
    region: 'Hills',
    to: 'SREEMANGAL',
    image: '/images/hills.jpg',
    description:
      'Touch down at luxury tea resort helipads and glide over emerald tea gardens and misty hills.',
  },
  {
    id: 'sundarbans',
    name: 'Sundarbans Delta',
    tagline: 'UNESCO World Heritage Site',
    region: 'Nature',
    to: 'SUNDARBAN',
    image: '/images/heli-delta.jpg',
    description:
      "See the world's largest mangrove forest and its winding tidal rivers from a low-altitude charter.",
  },
  {
    id: 'chattogram',
    name: 'Chattogram VIP Transfer',
    tagline: 'Commercial Capital',
    region: 'Business',
    to: 'CTG_VGEG',
    image: '/images/heli-helipad.jpg',
    description:
      'Attend port meetings and site inspections, and be back in Dhaka before dinner.',
  },
  {
    id: 'bandarban',
    name: 'Bandarban & Rangamati',
    tagline: 'Pristine Highlands',
    region: 'Hills',
    to: 'BANDARBAN',
    image: '/images/lake.jpg',
    description:
      'Replace winding mountain roads with a smooth flight over Kaptai Lake to hill resort helipads.',
  },
  {
    id: 'kuakata',
    name: 'Kuakata & Payra Port',
    tagline: 'Sunrise & Sunset Shore',
    region: 'Coastal',
    to: 'KUAKATA',
    image: '/images/beach.jpg',
    description:
      'A rare beach where you can watch both sunrise and sunset, with direct access to Payra Port.',
  },
];

export const SERVICES = [
  {
    id: 'corporate',
    icon: 'apartment',
    title: 'Corporate Shuttles',
    description:
      'Fast transfers for leadership teams between Dhaka and factories in Gazipur, Narayanganj, Cumilla and beyond.',
    cta: 'Corporate Plans',
    iconClass: 'bg-sky-light text-sky',
    ctaClass: 'text-sky',
    purpose: 'business',
    points: ['Monthly flight-hour packages', 'Dedicated account manager', 'Monthly invoicing with VAT challan'],
  },
  {
    id: 'medevac',
    icon: 'medical_services',
    title: '24/7 Emergency Medevac',
    description:
      'ICU-equipped helicopters with flight doctors, cardiac monitors and oxygen. Rapid clearance across all 64 districts.',
    cta: 'Emergency Hotline',
    iconClass: 'bg-danger-soft text-danger',
    ctaClass: 'text-danger',
    purpose: 'medevac',
    points: ['Airborne within 60 minutes', 'Certified flight paramedic on board', 'Hospital helipad coordination'],
  },
  {
    id: 'wedding',
    icon: 'celebration',
    title: 'Wedding & Grand Entries',
    description:
      'Make your day unforgettable with a helicopter arrival, flower petal drop and aerial couple photography.',
    cta: 'Event Packages',
    iconClass: 'bg-[#ffdbca] text-[#d95f00]',
    ctaClass: 'text-[#d95f00]',
    purpose: 'wedding',
    points: ['Decorated helicopter', 'Flower petal drop', 'All CAAB event permits handled'],
  },
  {
    id: 'filming',
    icon: 'videocam',
    title: 'Aerial Filming & Survey',
    description:
      'Doors-off flights and camera mounts for films, power line inspection, infrastructure and LiDAR surveys.',
    cta: 'Technical Details',
    iconClass: 'bg-surface-high text-sky',
    ctaClass: 'text-sky',
    purpose: 'survey',
    points: ['Gyro-stabilized camera mounts', 'Doors-off approval', 'Experienced film pilots'],
  },
];

export const PURPOSES = [
  { id: 'business', label: 'Corporate / VIP Charter' },
  { id: 'tourism', label: 'Tourism & Scenic Flight' },
  { id: 'wedding', label: 'Wedding & Event' },
  { id: 'medevac', label: 'Emergency Medevac' },
  { id: 'survey', label: 'Aerial Filming / Survey' },
];

export const ADD_ONS = [
  { id: 'limo', title: 'VIP Tarmac Limousine', description: 'Private car from the terminal to the helipad', price: 5000 },
  { id: 'refresh', title: 'In-Flight Refreshments', description: 'Juices, snacks and mineral water', price: 3500 },
  { id: 'oxygen', title: 'Medical Oxygen & Paramedic', description: 'Medical support setup on board', price: 15000 },
  { id: 'filming', title: 'Aerial Photography Permit', description: 'Official CAAB photo/video clearance', price: 12000 },
];

export const FAQS = [
  {
    q: 'How far in advance should I book a helicopter flight?',
    a: 'For airports and regular helipads (Dhaka, Chattogram, Sylhet, Cox’s Bazar) we need 6 to 12 hours notice for the CAAB flight plan. For private land, factories or event fields we recommend booking 24 to 48 hours ahead so we can arrange local permissions.',
  },
  {
    q: 'Can helicopters land at private factories or village grounds?',
    a: 'Yes. Any clear area of at least 30m × 30m without power lines, tall trees or obstacles can be used. Our operations team handles the CAAB clearance and local administration NOC.',
  },
  {
    q: 'What happens in bad weather or winter fog?',
    a: 'Safety comes first. If the captain or CAAB ATC decides visibility is unsafe, your flight is rescheduled at your convenience or fully refunded with no cancellation fee.',
  },
  {
    q: 'How much luggage can each passenger carry?',
    a: 'The standard allowance is 10–15 kg per passenger in soft bags. With fewer passengers on board, the allowance can be increased up to the aircraft cargo limit.',
  },
  {
    q: 'Which payment methods do you accept?',
    a: 'bKash, Nagad, Visa / Mastercard / AMEX and corporate bank transfer (RTGS / BEFTN) with a formal VAT invoice.',
  },
];

export const POLICIES = {
  'terms-and-conditions': {
    title: 'Terms & Conditions',
    updated: 'January 10, 2026',
    sections: [
      ['Bookings', 'A booking is confirmed once payment is received and a booking reference (e.g. FT-8942) is issued. All flights are subject to CAAB flight plan approval.'],
      ['Passenger information', 'Passengers must provide accurate names, ID numbers and weights. Incorrect information may lead to a delayed or cancelled flight for safety reasons.'],
      ['Baggage', 'Baggage must be in soft bags and within the stated weight. Dangerous goods are not permitted on board.'],
      ['Pricing', 'Prices shown are estimates based on direct flight time. Final billing follows the actual logged flight hours.'],
    ],
  },
  'cancellation-policy': {
    title: 'Cancellation Policy',
    updated: 'January 10, 2026',
    sections: [
      ['More than 72 hours before departure', 'Full refund minus a 5% processing fee.'],
      ['24 to 72 hours before departure', '75% refund of the total charter amount.'],
      ['Less than 24 hours before departure', '50% refund of the total charter amount.'],
      ['Weather or operational cancellation', 'If we cancel due to weather or safety, you receive a free reschedule or a 100% refund.'],
    ],
  },
  'safety-standards': {
    title: 'Aviation Safety Standards',
    updated: 'January 10, 2026',
    sections: [
      ['Certified operator', 'Fly Taxsee Aviation operates under CAAB Air Operator Certificate AOC #042.'],
      ['Pilots', 'All captains hold ATPL(H) or CPL(H) licences with a minimum of 2,000 flight hours and recurrent simulator training.'],
      ['Maintenance', 'Aircraft are maintained by manufacturer-approved engineers following OEM schedules.'],
      ['Weather minimums', 'We follow strict visual flight minimums and never fly when weather is unsafe.'],
    ],
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    updated: 'January 10, 2026',
    sections: [
      ['Information we collect', 'Names, contact details, ID numbers and weights needed for the CAAB passenger manifest.'],
      ['How we use it', 'Only to operate your flight, meet regulatory requirements and contact you about your booking.'],
      ['Sharing', 'Passenger data is shared only with CAAB and airport authorities as required by law.'],
      ['Your rights', 'You can request a copy or deletion of your data by emailing privacy@flytaxsee.com.bd.'],
    ],
  },
};

export const CONTACT = {
  phone: '+880 1700-829733',
  phoneHref: 'tel:+8801700829733',
  email: 'dispatch@flytaxsee.com.bd',
  address: 'Hangar 04, General Aviation Apron, Kurmitola, Dhaka-1229',
};
