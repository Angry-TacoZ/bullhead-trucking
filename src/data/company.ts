export interface CargoCategory {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  icon: 'freight' | 'food' | 'beverages' | 'paper' | 'bulk';
}

export const COMPANY = {
  legalName: 'Bullhead Trucking LLC',
  displayTitle: 'BULL HEAD',
  displaySubtitle: 'TRUCKING LLC',
  usdot: '2310967',
  mc: 'MC-788952',
  duns: '78-576-630',
  usdotStatus: 'ACTIVE',
  outOfServiceDate: 'None',
  operatingAuthorityStatus: 'NOT AUTHORIZED (Private / Intrastate exempt per SAFER)',
  entityType: 'CARRIER',
  operationClassification: 'Auth. For Hire',
  carrierOperation: 'Interstate',
  powerUnits: 3,
  nonCmvUnits: 0,
  drivers: 3,
  mcs150Date: '08/28/2023',
  mcs150Mileage: '289,490 (2022)',
  crashes24Mo: {
    fatal: 0,
    injury: 0,
    tow: 0,
    total: 0,
  },
  inspections24Mo: {
    total: 0,
    vehicle: 0,
    driver: 0,
    hazmat: 0,
    iep: 0,
  },
  safetyRating: 'None (Unrated)',
  snapshotDate: '11/29/2026',
  address: {
    street: '43 Burgners Mill Rd',
    city: 'Carlisle',
    state: 'PA',
    zip: '17015',
    full: '43 Burgners Mill Rd, Carlisle, PA 17015',
  },
  phone: '(717) 462-0069',
  phoneHref: 'tel:+17174620069',
  saferUrl:
    'https://safer.fmcsa.dot.gov/query.asp?searchtype=ANY&query_type=queryCarrierSnapshot&query_param=USDOT&query_string=2310967',
  motusUrl: 'https://motus.dot.gov/customer/2310967/account',
  corridor: 'I-81 & I-76 (PA Turnpike) Corridor',
  unitSampleId: '55023',
} as const;

export const CARGO_CATEGORIES: CargoCategory[] = [
  {
    id: 'general-freight',
    slug: 'General Freight',
    name: 'General Freight',
    tagline: 'Dependable point-to-point commercial loads',
    description:
      'Consistent, scheduled hauling for palletized commercial goods, packaged industrial supplies, and distribution-center replenishment across Pennsylvania and Mid-Atlantic lanes.',
    highlights: [
      'Direct tractor-trailer dispatch from Carlisle, PA',
      'Clean load securement and reliable transit windows',
      'Single-point phone communication with dispatch',
    ],
    icon: 'freight',
  },
  {
    id: 'food',
    slug: 'Food',
    name: 'Food',
    tagline: 'Clean-handling packaged & shelf-stable food loads',
    description:
      'Careful handling and on-time delivery for packaged food products, dry groceries, and regional food-supply distribution built around tight receiving appointments.',
    highlights: [
      'Appointment-driven warehouse & dock delivery',
      'Sanitary handling practices for packaged goods',
      'Access to Central PA food distribution corridors',
    ],
    icon: 'food',
  },
  {
    id: 'beverages',
    slug: 'Beverages',
    name: 'Beverages',
    tagline: 'Heavy-pallet stability for bottled & canned freight',
    description:
      'Balanced weight distribution and attentive road handling for high-density beverage pallets, keeping cartons intact from bottling plant to regional distributor.',
    highlights: [
      'Proper axle-weight balancing on dense loads',
      'Smooth transit for bottled and canned shipments',
      'Predictable scheduling for high-turnover hubs',
    ],
    icon: 'beverages',
  },
  {
    id: 'paper-products',
    slug: 'Paper Products',
    name: 'Paper Products',
    tagline: 'Dry, weather-protected paper & packaging freight',
    description:
      'Protected transport for commercial paper stock, corrugated packaging, cartons, and converted paper supplies moving into Mid-Atlantic manufacturing and fulfillment centers.',
    highlights: [
      'Moisture-conscious loading and transit care',
      'Supports Central PA packaging & print supply chains',
      'Consistent dock-to-dock turnaround',
    ],
    icon: 'paper',
  },
  {
    id: 'commodities-dry-bulk',
    slug: 'Commodities Dry Bulk',
    name: 'Commodities Dry Bulk',
    tagline: 'Regional hauling for dry bulk commodities',
    description:
      'Practical hauling support for dry bulk agricultural, industrial, and commercial commodity shipments tailored to customer loading and unloading schedules.',
    highlights: [
      'Coordinated plant and yard pickup timing',
      'Experienced commercial tractor operation',
      'Direct communication for multi-turn regional runs',
    ],
    icon: 'bulk',
  },
];

export const FLEET_PHOTOS = {
  yard: {
    src: '/images/kenworth-yard.jpg',
    alt: 'Bullhead Trucking LLC blue Kenworth Unit 55023 tractor parked in gravel yard',
    caption: 'Kenworth Unit #55023 — Carlisle, PA fleet equipment ready for dispatch.',
  },
  autumn: {
    src: '/images/kenworth-autumn.jpg',
    alt: 'Bullhead Trucking LLC blue Kenworth sleeper tractor featuring the Bull Head Trucking door decal',
    caption: 'Blue Kenworth sleeper tractor displaying the Bull Head Trucking LLC cab emblem.',
  },
} as const;

export const OWNER_PHOTO = {
  src: '/images/owner.jpg',
  name: 'Christine Segebart Metcalf',
  alt: 'Christine Segebart Metcalf, Owner of Bullhead Trucking LLC',
  role: 'Owner · Bullhead Trucking LLC',
} as const;
