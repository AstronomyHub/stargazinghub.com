import { wave2NorthAmericaCities } from './cities/wave2NorthAmerica';
import { wave2EuropeCities } from './cities/wave2Europe';
import { wave2AsiaOceaniaCities } from './cities/wave2AsiaOceania';
import { wave2JapanExtraCities } from './cities/wave2JapanExtra';

export type CityRegion = 'north-america' | 'europe' | 'east-asia' | 'oceania' | 'south-asia';

export interface DarkSkyEscapeSpot {
  name: string;
  direction: string;
  driveTime: string;
  distanceKm: number;
  bortle: string;
  highlight: string;
}

export interface CityStargazingItem {
  slug: string;
  city: string;
  stateOrArea: string;
  country: string;
  region: CityRegion;
  lat: number;
  lng: number;
  utcOffsetHours: number;
  elevationM: number;
  cityBortle: string;
  citySqm: string;
  bestMonths: string;
  canSeeFromCity: string;
  localConditions: string;
  escapeSpots: DarkSkyEscapeSpot[];
  nearbyDestinationSlugs?: string[];
}

export const CITY_REGION_LABELS: Record<CityRegion, string> = {
  'north-america': 'North America',
  europe: 'Europe & UK',
  'east-asia': 'East Asia',
  oceania: 'Australia & New Zealand',
  'south-asia': 'South & Southeast Asia',
};

const wave1Cities: CityStargazingItem[] = [
  // ── North America (10) ───────────────────────────────────────────
  {
    slug: 'los-angeles',
    city: 'Los Angeles',
    stateOrArea: 'California',
    country: 'United States',
    region: 'north-america',
    lat: 34.0522,
    lng: -118.2437,
    utcOffsetHours: -8,
    elevationM: 89,
    cityBortle: 'Bortle 9',
    citySqm: '17.4–18.0 mag/arcsec²',
    bestMonths: 'May – September (Galactic Core) · October – February (Crisp Desert Skies)',
    canSeeFromCity:
      'From the LA Basin you can spot the Moon, Jupiter, Saturn, Venus, bright first-magnitude stars, and ISS passes, but heavy urban skyglow hides the Milky Way and faint constellations.',
    localConditions:
      'Coastal marine layers frequently roll inland after sunset from May through July. Driving over the San Gabriel Mountains or east into the Mojave high desert climbs above both the marine inversion and most of the metro light dome.',
    escapeSpots: [
      {
        name: 'Mount Wilson & Angeles Crest Highway',
        direction: 'NE',
        driveTime: '1 hr',
        distanceKm: 55,
        bortle: 'Bortle 4–5',
        highlight: 'Quick high-elevation escape above the coastal marine layer; northern horizons stay noticeably darker than the southern LA light dome.',
      },
      {
        name: 'Joshua Tree National Park (Pinto Basin)',
        direction: 'E',
        driveTime: '2 hr 30 min',
        distanceKm: 225,
        bortle: 'Bortle 2–3',
        highlight: 'IDA International Dark Sky Park with iconic desert silhouettes; drive east past Cholla Cactus Garden to cut Palm Springs glow.',
      },
      {
        name: 'Anza-Borrego Desert State Park',
        direction: 'SE',
        driveTime: '2 hr 45 min',
        distanceKm: 245,
        bortle: 'Bortle 2–3',
        highlight: 'Expansive low southern horizons ideal for spring and summer Milky Way Galactic Core arcs.',
      },
    ],
    nearbyDestinationSlugs: ['joshua-tree-national-park'],
  },
  {
    slug: 'new-york',
    city: 'New York City',
    stateOrArea: 'New York',
    country: 'United States',
    region: 'north-america',
    lat: 40.7128,
    lng: -74.006,
    utcOffsetHours: -5,
    elevationM: 10,
    cityBortle: 'Bortle 9',
    citySqm: '17.2–17.8 mag/arcsec²',
    bestMonths: 'May – October (Milky Way) · November – March (Cold, Transparent Skies)',
    canSeeFromCity:
      'Inside the five boroughs, skyglow limits naked-eye viewing to the Moon, bright planets, and roughly 30–50 brightest stars such as Sirius, Vega, and Orion’s Belt.',
    localConditions:
      'The Northeast Corridor light dome stretches over 120 km in every direction. Summer humidity adds haze, while post-cold-front autumn and winter nights offer the sharpest transparency once you cross north of the Hudson Valley or head to the Atlantic shoreline.',
    escapeSpots: [
      {
        name: 'Jones Beach & Montauk Point (Long Island)',
        direction: 'E',
        driveTime: '1 hr – 2 hr 45 min',
        distanceKm: 190,
        bortle: 'Bortle 4–5',
        highlight: 'Unobstructed southern ocean horizon removes city lights directly behind the summer Milky Way core.',
      },
      {
        name: 'Catskill Mountains (North-South Lake / Slide Mountain)',
        direction: 'NNW',
        driveTime: '2 hr 30 min',
        distanceKm: 205,
        bortle: 'Bortle 3–4',
        highlight: 'Nearest mountain dark-sky refuge to Manhattan with clear Milky Way structure overhead on moonless nights.',
      },
      {
        name: 'Cherry Springs State Park, PA',
        direction: 'W',
        driveTime: '4 hr 45 min',
        distanceKm: 430,
        bortle: 'Bortle 2',
        highlight: 'Gold-tier IDA Dark Sky Park on a 700 m plateau—widely considered the darkest accessible stargazing field on the US East Coast.',
      },
    ],
  },
  {
    slug: 'san-francisco',
    city: 'San Francisco',
    stateOrArea: 'California',
    country: 'United States',
    region: 'north-america',
    lat: 37.7749,
    lng: -122.4194,
    utcOffsetHours: -8,
    elevationM: 16,
    cityBortle: 'Bortle 8–9',
    citySqm: '17.7–18.4 mag/arcsec²',
    bestMonths: 'April – October (Dry Season) · September – October (Lowest Coastal Fog)',
    canSeeFromCity:
      'Downtown San Francisco and the Bay Bridge corridor show bright planets, the Moon, and major constellations, though coastal fog and Silicon Valley skyglow wash out faint nebulae and the Milky Way.',
    localConditions:
      'Summer Pacific advection fog regularly blankets the western shoreline and Marin Headlands after dusk. Check satellite cloud layers carefully or head above 800 m on Mount Diablo / Mount Hamilton, or inland toward Pinnacles and the Sierra foothills.',
    escapeSpots: [
      {
        name: 'Point Reyes National Seashore',
        direction: 'NW',
        driveTime: '1 hr 15 min',
        distanceKm: 70,
        bortle: 'Bortle 3–4',
        highlight: 'Dark Pacific horizon to the west and south when coastal fog stays offshore.',
      },
      {
        name: 'Henry W. Coe State Park (East of Morgan Hill)',
        direction: 'SE',
        driveTime: '1 hr 35 min',
        distanceKm: 135,
        bortle: 'Bortle 3–4',
        highlight: 'High Diablo Range ridges sit above Bay Area valley haze and offer reliable dry summer transparency.',
      },
      {
        name: 'Pinnacles National Park (East Entrance)',
        direction: 'SSE',
        driveTime: '2 hr 15 min',
        distanceKm: 205,
        bortle: 'Bortle 2–3',
        highlight: 'Dramatic volcanic spires paired with genuinely dark central California skies and minimal fog.',
      },
    ],
  },
  {
    slug: 'seattle',
    city: 'Seattle',
    stateOrArea: 'Washington',
    country: 'United States',
    region: 'north-america',
    lat: 47.6062,
    lng: -122.3321,
    utcOffsetHours: -8,
    elevationM: 56,
    cityBortle: 'Bortle 8–9',
    citySqm: '17.8–18.5 mag/arcsec²',
    bestMonths: 'July – September (Dry Clear Skies & High Milky Way)',
    canSeeFromCity:
      'On clear Puget Sound evenings, bright planets, the Moon, and northern constellations are easily visible from city parks, and strong G3+ geomagnetic storms can even make auroras visible over the northern horizon.',
    localConditions:
      'Seattle sits at 47.6°N, meaning June astronomical darkness lasts under 4 hours, while October through May brings frequent Pacific cloud cover. Crossing Snoqualmie Pass into the Cascade rain shadow dramatically increases clear-night odds year-round.',
    escapeSpots: [
      {
        name: 'Mount Rainier National Park (Sunrise Point)',
        direction: 'SE',
        driveTime: '2 hr',
        distanceKm: 145,
        bortle: 'Bortle 2–3',
        highlight: '1,950 m alpine elevation climbs above low Puget Sound haze with iconic glaciated foregrounds (summer road access).',
      },
      {
        name: 'Goldendale Observatory State Park',
        direction: 'SSE',
        driveTime: '3 hr 30 min',
        distanceKm: 335,
        bortle: 'Bortle 2–3',
        highlight: 'Located in the dry eastern Cascade rain shadow with far more clear nights than western Washington.',
      },
      {
        name: 'Hurricane Ridge (Olympic National Park)',
        direction: 'WNW',
        driveTime: '2 hr 45 min (incl. ferry)',
        distanceKm: 140,
        bortle: 'Bortle 2',
        highlight: '360-degree mountain dark skies and one of the best vantage points in Washington for aurora and summer Milky Way.',
      },
    ],
  },
  {
    slug: 'chicago',
    city: 'Chicago',
    stateOrArea: 'Illinois',
    country: 'United States',
    region: 'north-america',
    lat: 41.8781,
    lng: -87.6298,
    utcOffsetHours: -6,
    elevationM: 181,
    cityBortle: 'Bortle 9',
    citySqm: '17.3–17.9 mag/arcsec²',
    bestMonths: 'May – October (Milky Way) · September – November (Clear Autumn Nights)',
    canSeeFromCity:
      'Along the Lake Michigan shoreline, looking east over the water improves contrast for bright planets, lunar rises, and major constellations, though Loop skyglow obscures the Milky Way.',
    localConditions:
      'Chicagoland’s light dome extends far into northern Illinois and northwest Indiana. Lake-effect clouds frequently build in late autumn and winter, making inland prairie preserves to the southwest or northern Michigan dark-sky parks the strongest escapes.',
    escapeSpots: [
      {
        name: 'Middle Fork River Forest Preserve',
        direction: 'S',
        driveTime: '2 hr 15 min',
        distanceKm: 215,
        bortle: 'Bortle 3–4',
        highlight: 'Illinois’s first IDA International Dark Sky Park with flat prairie horizons ideal for meteor showers.',
      },
      {
        name: 'Indiana Dunes (Kemil Beach / Lakefront)',
        direction: 'SE',
        driveTime: '1 hr',
        distanceKm: 80,
        bortle: 'Bortle 5',
        highlight: 'Closest dark-horizon escape for northern aurora alerts looking out over Lake Michigan.',
      },
      {
        name: 'Newport State Park (Door County, WI)',
        direction: 'N',
        driveTime: '4 hr',
        distanceKm: 390,
        bortle: 'Bortle 2–3',
        highlight: 'IDA International Dark Sky Park on a Lake Michigan peninsula with crisp northern and eastern skies.',
      },
    ],
  },
  {
    slug: 'denver',
    city: 'Denver',
    stateOrArea: 'Colorado',
    country: 'United States',
    region: 'north-america',
    lat: 39.7392,
    lng: -104.9903,
    utcOffsetHours: -7,
    elevationM: 1609,
    cityBortle: 'Bortle 8–9',
    citySqm: '17.8–18.4 mag/arcsec²',
    bestMonths: 'May – October (High-Altitude Transparency & Milky Way)',
    canSeeFromCity:
      'Denver’s 1,609 m elevation gives crisper planetary viewing than sea-level metros, but Front Range urban sprawl still hides the Milky Way core inside the I-25 corridor.',
    localConditions:
      'Colorado averages over 240 sunny days per year and low atmospheric humidity. Summer afternoon convective storms over the Rockies typically clear out by 21:00–22:00 local time, leaving remarkably transparent midnight skies.',
    escapeSpots: [
      {
        name: 'Pawnee National Grassland',
        direction: 'NE',
        driveTime: '1 hr 45 min',
        distanceKm: 170,
        bortle: 'Bortle 2–3',
        highlight: 'Wide-open high plains with zero mountain obstructions—prime for meteor showers and full-arch Milky Way panoramas.',
      },
      {
        name: 'Rocky Mountain National Park (Trail Ridge Road)',
        direction: 'NW',
        driveTime: '1 hr 45 min',
        distanceKm: 130,
        bortle: 'Bortle 2–3',
        highlight: 'Above 3,500 m tundra viewing in summer delivers razor-sharp transparency with minimal atmospheric extinction.',
      },
      {
        name: 'Great Sand Dunes National Park',
        direction: 'SSW',
        driveTime: '3 hr 45 min',
        distanceKm: 380,
        bortle: 'Bortle 1–2',
        highlight: 'IDA International Dark Sky Park surrounded by the Sangre de Cristo Mountains—true Bortle 1–2 desert darkness.',
      },
    ],
  },
  {
    slug: 'phoenix',
    city: 'Phoenix',
    stateOrArea: 'Arizona',
    country: 'United States',
    region: 'north-america',
    lat: 33.4484,
    lng: -112.074,
    utcOffsetHours: -7,
    elevationM: 331,
    cityBortle: 'Bortle 8–9',
    citySqm: '17.6–18.3 mag/arcsec²',
    bestMonths: 'October – June (Dry Clear Nights; Avoid July–August Monsoon Clouds)',
    canSeeFromCity:
      'Phoenix’s dry desert air keeps bright stars, Jupiter, Saturn, and the Moon sharp even from suburban yards, though the sprawling Valley light dome washes out the Milky Way.',
    localConditions:
      'One of the sunniest and driest major metros on Earth, Phoenix offers high clear-sky odds from autumn through spring. July and August bring monsoon moisture and dust storms; escaping 90 minutes north to higher elevation cools temperatures and cuts skyglow dramatically.',
    escapeSpots: [
      {
        name: 'Fountain Hills & McDowell Mountain Regional Park',
        direction: 'NE',
        driveTime: '45 min',
        distanceKm: 52,
        bortle: 'Bortle 4–5',
        highlight: 'IDA Dark Sky Community on the metro fringe—fastest weeknight escape for constellations and meteor showers.',
      },
      {
        name: 'Sedona & Coconino National Forest',
        direction: 'N',
        driveTime: '2 hr',
        distanceKm: 190,
        bortle: 'Bortle 3',
        highlight: 'Strict outdoor lighting ordinances protect red-rock silhouettes under dark northern Arizona skies.',
      },
      {
        name: 'Flagstaff / Wupatki National Monument',
        direction: 'N',
        driveTime: '2 hr 30 min',
        distanceKm: 250,
        bortle: 'Bortle 2',
        highlight: 'World’s first International Dark Sky City region at 2,100 m elevation with observatory-grade seeing.',
      },
    ],
  },
  {
    slug: 'austin',
    city: 'Austin',
    stateOrArea: 'Texas',
    country: 'United States',
    region: 'north-america',
    lat: 30.2672,
    lng: -97.7431,
    utcOffsetHours: -6,
    elevationM: 149,
    cityBortle: 'Bortle 8',
    citySqm: '18.0–18.6 mag/arcsec²',
    bestMonths: 'March – May & September – November (Mild, Clear Hill Country Nights)',
    canSeeFromCity:
      'Central Austin shows the Moon, bright planets, and major constellations like Scorpius and Orion, while the Milky Way becomes visible once you drive west past Dripping Springs into the Hill Country.',
    localConditions:
      'At 30.3°N, the summer Galactic Core rises higher above the southern horizon than in northern US cities. Watch Gulf of Mexico humidity and low morning stratus clouds; dry northwest cold fronts deliver the best transparency.',
    escapeSpots: [
      {
        name: 'Reimers Ranch Park (Milton Reimers Observatory)',
        direction: 'W',
        driveTime: '45 min',
        distanceKm: 48,
        bortle: 'Bortle 4',
        highlight: 'Closest Hill Country park with an on-site public observatory and darker western skies.',
      },
      {
        name: 'Enchanted Rock State Natural Area',
        direction: 'WNW',
        driveTime: '1 hr 45 min',
        distanceKm: 150,
        bortle: 'Bortle 3',
        highlight: 'IDA International Dark Sky Park atop a pink granite dome—iconic Central Texas Milky Way location.',
      },
      {
        name: 'South Llano River State Park',
        direction: 'W',
        driveTime: '2 hr 20 min',
        distanceKm: 230,
        bortle: 'Bortle 2',
        highlight: 'Deep Edwards Plateau darkness far west of the I-35 corridor light dome.',
      },
    ],
  },
  {
    slug: 'toronto',
    city: 'Toronto',
    stateOrArea: 'Ontario',
    country: 'Canada',
    region: 'north-america',
    lat: 43.6532,
    lng: -79.3832,
    utcOffsetHours: -5,
    elevationM: 76,
    cityBortle: 'Bortle 9',
    citySqm: '17.4–18.0 mag/arcsec²',
    bestMonths: 'May – October (Milky Way & Perseids) · August – October (Crisp Lake Nights)',
    canSeeFromCity:
      'Downtown Toronto and the GTA corridor restrict naked-eye stargazing to the Moon, bright planets, and primary constellations; even lakeside parks suffer from heavy reflection off urban haze.',
    localConditions:
      'Lake Ontario moderates temperature but drives lake-effect cloud cover from November through February. Driving north onto the Canadian Shield in Muskoka or west to the Bruce Peninsula drops Bortle levels rapidly.',
    escapeSpots: [
      {
        name: 'Torrance Barrens Dark-Sky Preserve',
        direction: 'N',
        driveTime: '2 hr 10 min',
        distanceKm: 195,
        bortle: 'Bortle 3',
        highlight: 'Canada’s first permanent Dark-Sky Preserve with open Precambrian granite barrens and 360-degree views.',
      },
      {
        name: 'Lennox and Addington Dark Sky Viewing Area',
        direction: 'ENE',
        driveTime: '2 hr 30 min',
        distanceKm: 225,
        bortle: 'Bortle 3',
        highlight: 'Dedicated concrete telescope pad and unobstructed southern horizon built specifically for stargazers.',
      },
      {
        name: 'Bruce Peninsula National Park',
        direction: 'NW',
        driveTime: '3 hr 30 min',
        distanceKm: 295,
        bortle: 'Bortle 2–3',
        highlight: 'Dark Georgian Bay and Lake Huron horizons ideal for both Milky Way and northern aurora photography.',
      },
    ],
  },
  {
    slug: 'vancouver',
    city: 'Vancouver',
    stateOrArea: 'British Columbia',
    country: 'Canada',
    region: 'north-america',
    lat: 49.2827,
    lng: -123.1207,
    utcOffsetHours: -8,
    elevationM: 2,
    cityBortle: 'Bortle 8–9',
    citySqm: '17.7–18.4 mag/arcsec²',
    bestMonths: 'July – September (Dry Summer Skies & Perseids)',
    canSeeFromCity:
      'From Spanish Banks or Cypress Mountain viewpoints you can see bright planets, constellations, and strong geomagnetic auroras to the north, while Lower Mainland glow washes out the Milky Way.',
    localConditions:
      'At 49.3°N, true astronomical darkness disappears briefly around the June solstice and Pacific rain systems dominate November through April. Driving east up Highway 3 into Manning Park or north along the Sea-to-Sky corridor reaches dry, high-altitude dark skies.',
    escapeSpots: [
      {
        name: 'Porteau Cove Provincial Park',
        direction: 'N',
        driveTime: '45 min',
        distanceKm: 52,
        bortle: 'Bortle 4–5',
        highlight: 'Popular quick Sea-to-Sky escape over Howe Sound for aurora alerts and bright meteor showers.',
      },
      {
        name: 'E.C. Manning Provincial Park (Cascade Lookout)',
        direction: 'E',
        driveTime: '2 hr 30 min',
        distanceKm: 215,
        bortle: 'Bortle 2–3',
        highlight: 'Transition zone into the drier BC interior with high alpine elevation and crisp Milky Way arches.',
      },
      {
        name: 'McDonald Park Dark Sky Preserve (Abbotsford)',
        direction: 'ESE',
        driveTime: '1 hr 15 min',
        distanceKm: 85,
        bortle: 'Bortle 4–5',
        highlight: 'Designated RASC Dark-Sky Preserve in the Fraser Valley with easy highway access for weeknight telescope sessions.',
      },
    ],
  },

  // ── Europe & UK (5) ──────────────────────────────────────────────
  {
    slug: 'london',
    city: 'London',
    stateOrArea: 'Greater London',
    country: 'United Kingdom',
    region: 'europe',
    lat: 51.5072,
    lng: -0.1276,
    utcOffsetHours: 0,
    elevationM: 11,
    cityBortle: 'Bortle 9',
    citySqm: '17.3–17.9 mag/arcsec²',
    bestMonths: 'August – April (True Astronomical Darkness Returns After Mid-July)',
    canSeeFromCity:
      'Inside the M25, stargazing is limited to the Moon, bright planets, and major constellations from open parks like Hampstead Heath or Greenwich Park.',
    localConditions:
      'At 51.5°N, London has no full astronomical twilight darkness from late May through mid-July. Autumn and winter bring long dark nights between Atlantic frontal systems—monitor rapid post-front clearings.',
    escapeSpots: [
      {
        name: 'South Downs International Dark Sky Reserve',
        direction: 'S',
        driveTime: '1 hr 20 min',
        distanceKm: 95,
        bortle: 'Bortle 3–4',
        highlight: 'Closest IDA Dark Sky Reserve to London; Birling Gap and Old Winchester Hill offer dark southern coastal horizons.',
      },
      {
        name: 'Cranborne Chase International Dark Sky Reserve',
        direction: 'WSW',
        driveTime: '2 hr',
        distanceKm: 155,
        bortle: 'Bortle 3',
        highlight: 'Rolling chalk downlands on the Dorset–Wiltshire border with visibly structured Milky Way skies.',
      },
      {
        name: 'Bannau Brycheiniog (Brecon Beacons), Wales',
        direction: 'W',
        driveTime: '3 hr 15 min',
        distanceKm: 260,
        bortle: 'Bortle 2–3',
        highlight: 'First International Dark Sky Reserve in Wales—dramatic mountain reservoirs under genuinely dark skies.',
      },
    ],
  },
  {
    slug: 'paris',
    city: 'Paris',
    stateOrArea: 'Île-de-France',
    country: 'France',
    region: 'europe',
    lat: 48.8566,
    lng: 2.3522,
    utcOffsetHours: 1,
    elevationM: 35,
    cityBortle: 'Bortle 9',
    citySqm: '17.4–18.0 mag/arcsec²',
    bestMonths: 'August – October & February – April (Dark Nights & Clear High Pressure)',
    canSeeFromCity:
      'Central Paris hides all but the Moon, Venus, Jupiter, Saturn, and the brightest first-magnitude stars due to the dense Île-de-France urban halo.',
    localConditions:
      'Paris’s light dome extends roughly 80–100 km outward. At 48.9°N, summer twilight stays bright past midnight in June; late summer and crisp winter anticyclones provide the best transparency south and southeast of the capital.',
    escapeSpots: [
      {
        name: 'Parc Naturel Régional du Perche',
        direction: 'WSW',
        driveTime: '2 hr',
        distanceKm: 155,
        bortle: 'Bortle 3–4',
        highlight: 'Low-density rolling countryside west of Chartres—fastest escape outside the Paris skyglow halo.',
      },
      {
        name: 'Parc Naturel Régional du Morvan',
        direction: 'SE',
        driveTime: '2 hr 45 min',
        distanceKm: 245,
        bortle: 'Bortle 2–3',
        highlight: 'Burgundy’s forested highland lakes offer some of the darkest skies within a weekend drive of Paris.',
      },
      {
        name: 'Parc National des Cévennes (IDA Reserve)',
        direction: 'S',
        driveTime: '6 hr',
        distanceKm: 590,
        bortle: 'Bortle 2',
        highlight: 'Europe’s largest International Dark Sky Reserve with pristine southern Milky Way visibility.',
      },
    ],
  },
  {
    slug: 'berlin',
    city: 'Berlin',
    stateOrArea: 'Berlin / Brandenburg',
    country: 'Germany',
    region: 'europe',
    lat: 52.52,
    lng: 13.405,
    utcOffsetHours: 1,
    elevationM: 34,
    cityBortle: 'Bortle 8–9',
    citySqm: '17.6–18.3 mag/arcsec²',
    bestMonths: 'August – April (Long Dark Nights; White Nights in June)',
    canSeeFromCity:
      'From Tempelhofer Feld or city outskirts you can easily observe planets, the Moon, and major constellations, though the Milky Way requires heading into rural Brandenburg.',
    localConditions:
      'Berlin benefits from sparsely populated Brandenburg immediately outside the ring road—giving it one of the shortest drives to a certified Dark Sky Park of any European capital. Note that at 52.5°N, astronomical twilight persists all night from late May to mid-July.',
    escapeSpots: [
      {
        name: 'Sternenpark Westhavelland',
        direction: 'WNW',
        driveTime: '1 hr 15 min',
        distanceKm: 90,
        bortle: 'Bortle 2–3',
        highlight: 'Germany’s first IDA International Dark Sky Reserve—remarkably dark skies just over an hour from central Berlin.',
      },
      {
        name: 'Uckermark Lakes Nature Park',
        direction: 'NNE',
        driveTime: '1 hr 30 min',
        distanceKm: 105,
        bortle: 'Bortle 3',
        highlight: 'Quiet glacial lakes with wide northern horizons well suited for summer noctilucent clouds and aurora.',
      },
      {
        name: 'Müritz National Park',
        direction: 'NNW',
        driveTime: '1 hr 50 min',
        distanceKm: 145,
        bortle: 'Bortle 2–3',
        highlight: 'Minimal artificial light across Mecklenburg’s lake district with sharp winter Milky Way overhead.',
      },
    ],
  },
  {
    slug: 'munich',
    city: 'Munich',
    stateOrArea: 'Bavaria',
    country: 'Germany',
    region: 'europe',
    lat: 48.1351,
    lng: 11.582,
    utcOffsetHours: 1,
    elevationM: 519,
    cityBortle: 'Bortle 8–9',
    citySqm: '17.7–18.4 mag/arcsec²',
    bestMonths: 'August – October (Alpine Föhn Clarity) · January – March (Winter Skies)',
    canSeeFromCity:
      'Urban Munich limits stargazing to planets, the Moon, and bright constellations, but rapid elevation gain toward the Bavarian Alps unlocks crisp Bortle 3 skies within 75 minutes.',
    localConditions:
      'Föhn wind events often clear clouds rapidly over the Alpine foothills while creating razor-sharp transparency (though occasionally gusty seeing for long focal lengths). Autumn temperature inversions frequently leave mountain passes clear above valley fog.',
    escapeSpots: [
      {
        name: 'Sternenpark Winklmoos-Alm (Chiemgau Alps)',
        direction: 'ESE',
        driveTime: '1 hr 30 min',
        distanceKm: 120,
        bortle: 'Bortle 2–3',
        highlight: 'Certified IDA Dark Sky Park at 1,200 m elevation above Bavarian valley mist.',
      },
      {
        name: 'Walchensee & Sylvensteinsee',
        direction: 'S',
        driveTime: '1 hr 10 min',
        distanceKm: 75,
        bortle: 'Bortle 3–4',
        highlight: 'Accessible alpine lakes with dramatic Karwendel mountain reflections under starry skies.',
      },
      {
        name: 'Großglockner High Alpine Road (Edelweißspitze)',
        direction: 'SE',
        driveTime: '2 hr 45 min',
        distanceKm: 205,
        bortle: 'Bortle 2',
        highlight: '2,571 m high-alpine summit accessible May–October for astrophotography above atmospheric haze.',
      },
    ],
  },
  {
    slug: 'madrid',
    city: 'Madrid',
    stateOrArea: 'Community of Madrid',
    country: 'Spain',
    region: 'europe',
    lat: 40.4168,
    lng: -3.7038,
    utcOffsetHours: 1,
    elevationM: 667,
    cityBortle: 'Bortle 9',
    citySqm: '17.3–17.9 mag/arcsec²',
    bestMonths: 'May – October (Dry Iberian Clear Skies & High Milky Way)',
    canSeeFromCity:
      'Central Madrid has one of Europe’s brightest urban light domes, limiting city-center observing to the Moon, bright planets, and roughly 40 brightest stars.',
    localConditions:
      'Perched on the dry Meseta plateau at 667 m, central Spain enjoys far more clear nights per year than northern Europe. Crossing north over the Sierra de Guadarrama or east into Guadalajara/Cuenca quickly blocks Madrid’s skyglow.',
    escapeSpots: [
      {
        name: 'Sierra de Gredos (Plataforma de Gredos)',
        direction: 'W',
        driveTime: '2 hr',
        distanceKm: 175,
        bortle: 'Bortle 2–3',
        highlight: 'Starlight-certified mountain reserve at 1,750 m with crystal-clear Iberian plateau transparency.',
      },
      {
        name: 'Serranía de Cuenca (Starlight Destination)',
        direction: 'E',
        driveTime: '2 hr 10 min',
        distanceKm: 195,
        bortle: 'Bortle 2',
        highlight: 'Sparsely populated limestone canyons offering some of the darkest skies in mainland Europe.',
      },
      {
        name: 'Alto Tajo Natural Park (Guadalajara)',
        direction: 'ENE',
        driveTime: '2 hr 15 min',
        distanceKm: 185,
        bortle: 'Bortle 2',
        highlight: 'Vast protected plateau with minimal horizon glow and dependable summer clear skies.',
      },
    ],
  },

  // ── East Asia (6) ────────────────────────────────────────────────
  {
    slug: 'tokyo',
    city: 'Tokyo',
    stateOrArea: 'Kanto',
    country: 'Japan',
    region: 'east-asia',
    lat: 35.6762,
    lng: 139.6503,
    utcOffsetHours: 9,
    elevationM: 40,
    cityBortle: 'Bortle 9',
    citySqm: '17.2–17.8 mag/arcsec²',
    bestMonths: 'November – March (Dry Kanto Winter Skies) · May – August (Highland Milky Way)',
    canSeeFromCity:
      'Across central 23 wards, urban skyglow restricts viewing to the Moon, bright planets, and first-magnitude stars like Sirius, Vega, and Capella.',
    localConditions:
      'Winter northwest dry winds give Kanto its highest clear-sky frequency of the year, while June–July brings the tsuyu rainy season. Heading west into Yamanashi/Nagano highlands or south to the Izu Peninsula escapes the massive Tokyo Bay light dome.',
    escapeSpots: [
      {
        name: 'Nobeyama Highland (Nagano)',
        direction: 'WNW',
        driveTime: '2 hr 45 min',
        distanceKm: 185,
        bortle: 'Bortle 3',
        highlight: 'Home to the Nobeyama Radio Observatory at 1,350 m—Japan’s classic weekend dark-sky plateau from Tokyo.',
      },
      {
        name: 'Mount Fuji Fifth Station / Lake Motosu (Yamanashi)',
        direction: 'WSW',
        driveTime: '2 hr 15 min',
        distanceKm: 130,
        bortle: 'Bortle 3–4',
        highlight: 'High elevation above Kanto haze with iconic Mount Fuji silhouettes beneath the Milky Way.',
      },
      {
        name: 'Kozu Island (Kozushima, Tokyo Islands)',
        direction: 'S',
        driveTime: '3 hr 45 min (jet ferry)',
        distanceKm: 178,
        bortle: 'Bortle 2',
        highlight: 'Certified IDA International Dark Sky Park within Tokyo Metropolis with pure ocean-horizon darkness.',
      },
    ],
    nearbyDestinationSlugs: ['mount-fuji-shizuoka'],
  },
  {
    slug: 'osaka',
    city: 'Osaka',
    stateOrArea: 'Kansai',
    country: 'Japan',
    region: 'east-asia',
    lat: 34.6937,
    lng: 135.5023,
    utcOffsetHours: 9,
    elevationM: 12,
    cityBortle: 'Bortle 9',
    citySqm: '17.4–18.0 mag/arcsec²',
    bestMonths: 'October – March (Crisp Dry Air) · April – August (Kii Peninsula Milky Way)',
    canSeeFromCity:
      'Osaka Bay and the Keihanshin metro glow limit downtown viewing to the Moon, bright planets, and major constellations.',
    localConditions:
      'The Kii Mountain Range directly south of Osaka acts as a natural shield against city lights, giving Kansai observers dark southern Pacific horizons for the Galactic Core.',
    escapeSpots: [
      {
        name: 'Odaigahara Plateau (Nara / Mie)',
        direction: 'SE',
        driveTime: '2 hr 45 min',
        distanceKm: 135,
        bortle: 'Bortle 2–3',
        highlight: '1,600 m alpine plateau with dark eastern and southern horizons when Pacific clouds clear.',
      },
      {
        name: 'Kushimoto / Cape Shionomisaki (Wakayama)',
        direction: 'S',
        driveTime: '3 hr',
        distanceKm: 210,
        bortle: 'Bortle 2–3',
        highlight: 'Southernmost tip of Honshu with zero artificial light over the Pacific Ocean directly below the Milky Way core.',
      },
      {
        name: 'Soni Highland (Nara)',
        direction: 'E',
        driveTime: '1 hr 45 min',
        distanceKm: 85,
        bortle: 'Bortle 4',
        highlight: 'Open pampas-grass plateau with quick evening access from Osaka and Kyoto.',
      },
    ],
  },
  {
    slug: 'sapporo',
    city: 'Sapporo',
    stateOrArea: 'Hokkaido',
    country: 'Japan',
    region: 'east-asia',
    lat: 43.0618,
    lng: 141.3545,
    utcOffsetHours: 9,
    elevationM: 26,
    cityBortle: 'Bortle 8',
    citySqm: '18.0–18.6 mag/arcsec²',
    bestMonths: 'May – October (Clear Hokkaido Skies Without Tsuyu Rainy Season)',
    canSeeFromCity:
      'Central Sapporo washes out the Milky Way, but because Hokkaido lacks dense surrounding megacities, Bortle 3–4 skies sit less than an hour outside town.',
    localConditions:
      'Unlike Honshu, Hokkaido largely skips the June rainy season, making June through October prime for Milky Way and Perseid viewing. Winter brings heavy Sea of Japan snowfall on the west side while eastern Hokkaido (Tokachi/Kushiro) stays remarkably clear.',
    escapeSpots: [
      {
        name: 'Lake Shikotsu & Bifue Pass',
        direction: 'S',
        driveTime: '1 hr',
        distanceKm: 55,
        bortle: 'Bortle 3–4',
        highlight: 'Caldera lake ringed by volcanic peaks with crisp reflections and quick access from Sapporo.',
      },
      {
        name: 'Biei & Tokachidake Foothills',
        direction: 'ENE',
        driveTime: '2 hr 15 min',
        distanceKm: 155,
        bortle: 'Bortle 2–3',
        highlight: 'Rolling agricultural hills and volcanic ridge views under pristine central Hokkaido skies.',
      },
      {
        name: 'Lake Mashu & Teshikaga (Eastern Hokkaido)',
        direction: 'E',
        driveTime: '4 hr 30 min',
        distanceKm: 335,
        bortle: 'Bortle 1–2',
        highlight: 'One of Japan’s darkest and clearest caldera viewpoints, especially reliable in autumn and winter.',
      },
    ],
  },
  {
    slug: 'taipei',
    city: 'Taipei',
    stateOrArea: 'Northern Taiwan',
    country: 'Taiwan',
    region: 'east-asia',
    lat: 25.033,
    lng: 121.5654,
    utcOffsetHours: 8,
    elevationM: 10,
    cityBortle: 'Bortle 9',
    citySqm: '17.3–17.9 mag/arcsec²',
    bestMonths: 'May – October (High Summer Milky Way) · October – December (Dry Mountain Nights)',
    canSeeFromCity:
      'Inside the Taipei Basin, heavy urban glow and frequent humidity restrict naked-eye observing to the Moon, bright planets, and first-magnitude stars.',
    localConditions:
      'At 25.0°N, the Galactic Core climbs remarkably high overhead in summer. Northeast monsoon clouds often cover northern Taiwan from November to March, while climbing above 2,500 m in Central Taiwan rises directly above the cloud deck.',
    escapeSpots: [
      {
        name: 'Yangmingshan (Qingtiangang / Xiaoyoukeng)',
        direction: 'N',
        driveTime: '45 min',
        distanceKm: 24,
        bortle: 'Bortle 5',
        highlight: 'Quickest high-ground escape above Taipei—northern coastal direction stays noticeably darker than the southern basin.',
      },
      {
        name: 'Wufenshan & Northeast Coast (Ruifang)',
        direction: 'E',
        driveTime: '1 hr',
        distanceKm: 45,
        bortle: 'Bortle 4',
        highlight: 'Ridge and Pacific coast views with unobstructed eastern horizons for rising summer Milky Way arches.',
      },
      {
        name: 'Hehuanshan Dark Sky Park (Nantou)',
        direction: 'S',
        driveTime: '3 hr 30 min',
        distanceKm: 235,
        bortle: 'Bortle 2–3',
        highlight: 'Taiwan’s first IDA International Dark Sky Park at 3,275 m—above lowland humidity and cloud inversions.',
      },
    ],
    nearbyDestinationSlugs: ['hehuanshan-taiwan'],
  },
  {
    slug: 'seoul',
    city: 'Seoul',
    stateOrArea: 'Seoul Capital Area',
    country: 'South Korea',
    region: 'east-asia',
    lat: 37.5665,
    lng: 126.978,
    utcOffsetHours: 9,
    elevationM: 38,
    cityBortle: 'Bortle 9',
    citySqm: '17.2–17.8 mag/arcsec²',
    bestMonths: 'October – April (Dry Clear Air) · May & September (Shoulder Milky Way)',
    canSeeFromCity:
      'Within the Seoul–Incheon metropolitan basin, skyglow hides faint stars and the Milky Way, leaving only the Moon, bright planets, and primary constellations.',
    localConditions:
      'Summer monsoon (jangma) peaks in July–August and spring fine dust can reduce transparency. Crisp post-front autumn and winter nights heading east into Gangwon Province’s high mountain passes provide the cleanest skies.',
    escapeSpots: [
      {
        name: 'Jungmisan Observatory (Yangpyeong)',
        direction: 'E',
        driveTime: '1 hr 15 min',
        distanceKm: 65,
        bortle: 'Bortle 4–5',
        highlight: 'Accessible forested mountain ridge east of Seoul for weeknight constellations and planetary viewing.',
      },
      {
        name: 'Anbandegi Highland (Gangneung)',
        direction: 'E',
        driveTime: '2 hr 45 min',
        distanceKm: 215,
        bortle: 'Bortle 3',
        highlight: '1,100 m highland cabbage fields with wide 360-degree mountain horizons—Korea’s most famous Milky Way spot.',
      },
      {
        name: 'Yeongyang Firefly Eco Park (Gyeongbuk)',
        direction: 'SE',
        driveTime: '3 hr 30 min',
        distanceKm: 270,
        bortle: 'Bortle 2–3',
        highlight: 'Asia’s first IDA International Dark Sky Park with preserved rural valley darkness.',
      },
    ],
  },
  {
    slug: 'hong-kong',
    city: 'Hong Kong',
    stateOrArea: 'Hong Kong SAR',
    country: 'China',
    region: 'east-asia',
    lat: 22.3193,
    lng: 114.1694,
    utcOffsetHours: 8,
    elevationM: 32,
    cityBortle: 'Bortle 9',
    citySqm: '17.0–17.6 mag/arcsec²',
    bestMonths: 'October – December (Dry Clear Autumn) · May – August (Summer Milky Way Breaks)',
    canSeeFromCity:
      'Victoria Harbour and Kowloon are among the brightest urban cores on Earth, limiting city viewing to the Moon, bright planets, and roughly 20–30 brightest stars.',
    localConditions:
      'At 22.3°N, the Galactic Core arcs nearly straight overhead in summer and southern constellations like Crux skirt the horizon. High-humidity spring fog clears out dramatically in autumn; eastern Sai Kung and southern Lantau face open South China Sea horizons.',
    escapeSpots: [
      {
        name: 'High Island Reservoir East Dam (Sai Kung)',
        direction: 'E',
        driveTime: '1 hr',
        distanceKm: 32,
        bortle: 'Bortle 4',
        highlight: 'Hexagonal volcanic columns facing open eastern and southern ocean horizons away from Kowloon.',
      },
      {
        name: 'Astropark (Chong Hing Water Sports Centre, Sai Kung)',
        direction: 'E',
        driveTime: '55 min',
        distanceKm: 28,
        bortle: 'Bortle 4–5',
        highlight: 'Purpose-built public stargazing park with reclining benches and telescope piers.',
      },
      {
        name: 'Shek Pik / Shui Hau (South Lantau)',
        direction: 'SW',
        driveTime: '1 hr 15 min',
        distanceKm: 42,
        bortle: 'Bortle 4',
        highlight: 'Dark southern ocean horizon ideal for summer Milky Way core shots and meteor showers.',
      },
    ],
  },

  // ── Australia & New Zealand (2) ──────────────────────────────────
  {
    slug: 'sydney',
    city: 'Sydney',
    stateOrArea: 'New South Wales',
    country: 'Australia',
    region: 'oceania',
    lat: -33.8688,
    lng: 151.2093,
    utcOffsetHours: 10,
    elevationM: 19,
    cityBortle: 'Bortle 8–9',
    citySqm: '17.6–18.3 mag/arcsec²',
    bestMonths: 'April – October (Overhead Galactic Core & Dry Winter Skies)',
    canSeeFromCity:
      'From coastal headlands like Palm Beach or La Perouse you can spot the Southern Cross, Alpha Centauri, and bright planets, while Sydney’s urban dome hides the Magellanic Clouds and faint Milky Way dust lanes.',
    localConditions:
      'Southern Hemisphere observers get a prime view: from May through September the Galactic Core passes directly through the zenith overhead. Crossing west over the Blue Mountains leaves coastal cloud and Sydney skyglow behind.',
    escapeSpots: [
      {
        name: 'Palm Beach (Barrenjoey Headland)',
        direction: 'N',
        driveTime: '1 hr',
        distanceKm: 43,
        bortle: 'Bortle 4–5',
        highlight: 'Quickest dark-ocean escape north of the harbour with clear eastern Milky Way rises.',
      },
      {
        name: 'Blue Mountains (Govetts Leap / Mount Victoria)',
        direction: 'W',
        driveTime: '1 hr 45 min',
        distanceKm: 120,
        bortle: 'Bortle 3–4',
        highlight: '1,000 m sandstone plateau above coastal haze with crisp western and southern skies.',
      },
      {
        name: 'Warrumbungle National Park (Coonabarabran)',
        direction: 'NW',
        driveTime: '5 hr 30 min',
        distanceKm: 470,
        bortle: 'Bortle 1–2',
        highlight: 'Australia’s first IDA International Dark Sky Park next to Siding Spring Observatory.',
      },
    ],
  },
  {
    slug: 'melbourne',
    city: 'Melbourne',
    stateOrArea: 'Victoria',
    country: 'Australia',
    region: 'oceania',
    lat: -37.8136,
    lng: 144.9631,
    utcOffsetHours: 10,
    elevationM: 31,
    cityBortle: 'Bortle 8–9',
    citySqm: '17.7–18.4 mag/arcsec²',
    bestMonths: 'March – October (Overhead Milky Way & Southern Aurora Season)',
    canSeeFromCity:
      'Inner Melbourne shows the Southern Cross, Orion, Jupiter, and Saturn clearly, though you need to leave the Port Phillip Bay urban belt to resolve the Magellanic Clouds and Milky Way core.',
    localConditions:
      'At 37.8°S, Melbourne sits far enough south that strong geomagnetic storms trigger visible Aurora Australis over the Bass Strait horizon. Fast-moving Southern Ocean fronts mean checking hourly cloud cover before driving out pays off.',
    escapeSpots: [
      {
        name: 'Mornington Peninsula (Cape Schanck / Flinders)',
        direction: 'S',
        driveTime: '1 hr 20 min',
        distanceKm: 95,
        bortle: 'Bortle 3–4',
        highlight: 'Unobstructed southern ocean horizon—Victoria’s go-to launch point for Aurora Australis and Milky Way.',
      },
      {
        name: 'Phillip Island (The Nobbies / Pyramid Rock)',
        direction: 'SSE',
        driveTime: '1 hr 45 min',
        distanceKm: 140,
        bortle: 'Bortle 3',
        highlight: 'Dark Bass Strait skies with dramatic basalt sea stacks in the foreground.',
      },
      {
        name: 'Great Otway National Park (Cape Otway)',
        direction: 'SW',
        driveTime: '2 hr 45 min',
        distanceKm: 225,
        bortle: 'Bortle 2',
        highlight: 'Pristine southern coastal darkness far west of Melbourne’s light dome.',
      },
    ],
  },

  // ── South Asia (1) ───────────────────────────────────────────────
  {
    slug: 'bengaluru',
    city: 'Bengaluru',
    stateOrArea: 'Karnataka',
    country: 'India',
    region: 'south-asia',
    lat: 12.9716,
    lng: 77.5946,
    utcOffsetHours: 5.5,
    elevationM: 920,
    cityBortle: 'Bortle 8–9',
    citySqm: '17.6–18.3 mag/arcsec²',
    bestMonths: 'November – April (Dry Post-Monsoon Skies & Clear Southern Milky Way)',
    canSeeFromCity:
      'From Bengaluru’s 920 m plateau, bright planets, the Moon, and major constellations like Orion and Scorpius are visible on dry winter nights, while city glow hides the Milky Way.',
    localConditions:
      'Southwest and northeast monsoons bring heavy cloud cover from June through October, but November through April delivers long stretches of clear tropical skies. At 13°N, both northern and deep southern constellations (including the Southern Cross) are reachable.',
    escapeSpots: [
      {
        name: 'Nandi Hills & Skandagiri Foothills',
        direction: 'N',
        driveTime: '1 hr 15 min',
        distanceKm: 62,
        bortle: 'Bortle 4–5',
        highlight: 'Quick northern plateau escape with darker skies looking away from Bengaluru’s southern light dome.',
      },
      {
        name: 'Bheemeshwari / Cauvery Wildlife Sanctuary Fringe',
        direction: 'S',
        driveTime: '2 hr 15 min',
        distanceKm: 105,
        bortle: 'Bortle 3–4',
        highlight: 'Forested river valley south of the metro where the Milky Way core becomes clearly visible to the naked eye.',
      },
      {
        name: 'Coorg (Kodagu) / Chikmagalur Highlands',
        direction: 'W',
        driveTime: '4 hr 30 min',
        distanceKm: 250,
        bortle: 'Bortle 2–3',
        highlight: 'Western Ghats hill-station elevation with crisp winter transparency and minimal artificial lighting.',
      },
    ],
  },
];

export const cityStargazingList: CityStargazingItem[] = [
  ...wave1Cities,
  ...wave2NorthAmericaCities,
  ...wave2EuropeCities,
  ...wave2AsiaOceaniaCities,
  ...wave2JapanExtraCities,
];

export function getCityBySlug(slug: string): CityStargazingItem | undefined {
  return cityStargazingList.find((item) => item.slug === slug);
}

export function getCitiesByRegion(region: CityRegion): CityStargazingItem[] {
  return cityStargazingList.filter((item) => item.region === region);
}
