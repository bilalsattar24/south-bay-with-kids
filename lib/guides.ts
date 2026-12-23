export type GuideVenue = {
  listingSlug: string;
  /** Why this listing belongs on the guide. Must match directory or issue data. */
  note: string;
};

export type GuidePlace = {
  name: string;
  city: string;
  address?: string;
  note: string;
  source: string;
};

export type GuideLink = {
  href: string;
  label: string;
  note: string;
};

export type Guide = {
  slug: string;
  path: string;
  title: string;
  heading: string;
  description: string;
  intro: readonly string[];
  listingSlugs: readonly string[];
  venues: readonly GuideVenue[];
  places: readonly GuidePlace[];
  links: readonly GuideLink[];
  closing: readonly string[];
};

export const GUIDES_INDEX_PATH = "/guides";

export const GUIDES: readonly Guide[] = [
  {
    slug: "summer-camps-south-bay",
    path: "/guides/summer-camps-south-bay",
    title: "Summer Camps in Torrance & the South Bay",
    heading: "Summer camps in the South Bay",
    description:
      "South Bay summer camp starting points from this site's directory: DIG IT, My Gym Torrance, and AdventurePlex, plus Torrance and Manhattan Beach rec pages.",
    intro: [
      "This directory does not have a camps category yet. The listings below are the businesses already on the site whose notes mention camps, plus the city recreation pages that weekly issues already use for Torrance and Manhattan Beach.",
      "Camp weeks, prices, and sign-up windows are not stored here. Check the venue or the city page before you plan around a date.",
    ],
    listingSlugs: ["dig-it", "my-gym-torrance", "adventureplex"],
    venues: [
      {
        listingSlug: "dig-it",
        note: "The directory listing says DIG IT is a construction-themed indoor playground at Del Amo that hosts parties and camps.",
      },
      {
        listingSlug: "my-gym-torrance",
        note: "The directory listing says My Gym Torrance runs kids' fitness classes, camps, and parties.",
      },
      {
        listingSlug: "adventureplex",
        note: "The seed notes for AdventurePlex say the Manhattan Beach facility runs parties, camps, and drop-in play. The public listing describes it as a large indoor/outdoor play facility run by Beach Cities Health District.",
      },
    ],
    places: [],
    links: [
      {
        href: "https://torrance.rec.us",
        label: "Torrance recreation registration",
        note: "Weekly issues send Torrance rec sign-ups to torrance.rec.us, including the December Wilson Park Snow Day pre-registration.",
      },
      {
        href: "https://www.manhattanbeach.gov/departments/parks-and-recreation/special-events",
        label: "Manhattan Beach Parks and Recreation",
        note: "Past issues use the city's Parks and Recreation pages for Manhattan Beach family events.",
      },
      {
        href: "/directory/gymnastics-tumbling-and-kids-fitness",
        label: "Kids gymnastics in Torrance",
        note: "The gymnastics category page tells parents to ask whether camp weeks use the same coaches as the school-year program.",
      },
      {
        href: "/directory/indoor-playgrounds-and-play-spaces",
        label: "Indoor playgrounds in Torrance and the South Bay",
        note: "The full indoor-play list, including DIG IT and AdventurePlex.",
      },
    ],
    closing: [
      "When a camp or rec week is actually on the calendar, it shows up in the weekly email and on the latest weekend page.",
    ],
  },
  {
    slug: "free-things-to-do-with-kids-south-bay",
    path: "/guides/free-things-to-do-with-kids-south-bay",
    title: "Free Things to Do with Kids in the South Bay",
    heading: "Free things to do with kids",
    description:
      "Free South Bay outings already covered here: Cabrillo Marine Aquarium, Madrona Marsh, library storytimes, Wilson Park trains, and the beach piers.",
    intro: [
      "These are free or donation-based places that already show up in the directory or in past weekly issues. Parking is separate, and a few aquarium visits ask for a suggested donation that is not required.",
      "One-off festivals come and go. The latest weekend page is the place for what is free this week.",
    ],
    listingSlugs: [
      "cabrillo-marine-aquarium",
      "madrona-marsh-preserve-and-nature-center",
    ],
    venues: [
      {
        listingSlug: "cabrillo-marine-aquarium",
        note: "The directory lists Cabrillo Marine Aquarium as a free City of LA aquarium at Cabrillo Beach. Issues note a suggested donation of $10 adult / $5 child that is not required, and Cabrillo Beach parking of $3/hour up to $9 a day.",
      },
      {
        listingSlug: "madrona-marsh-preserve-and-nature-center",
        note: "The directory lists Madrona Marsh as a free nature preserve with kids' programs in Torrance. Friday Fun and nature walks at the Nature Center appear throughout the archive.",
      },
    ],
    places: [
      {
        name: "Hermosa Beach Library",
        city: "Hermosa Beach",
        address: "550 Pier Avenue",
        note: "Past issues list free storytimes and kids' programs here, including Smarty Pants Storytime.",
        source: "Weekly issues, including August 22 and August 28, 2026.",
      },
      {
        name: "Manhattan Beach Library",
        city: "Manhattan Beach",
        address: "1320 Highland Ave",
        note: "Issues list free library programs here, including Saturday Storytime and the Noon Year's Eve party for ages 2–12 with a parent or caregiver.",
        source: "September 4 and December 16, 2026 issues.",
      },
      {
        name: "North Torrance Library",
        city: "Torrance",
        note: "Family Storytime at North Torrance Library appears in the September issues as a free kids' program.",
        source: "September 11 and September 18, 2026 issues.",
      },
      {
        name: "Wilson Park",
        city: "Torrance",
        address: "2200 Crenshaw Blvd",
        note: "The December 16 issue says the Southern California Live Steamers offer free rides on regular run days. Holiday train tickets are a separate paid event.",
        source: "December 16, 2026 issue.",
      },
      {
        name: "Manhattan Beach Pier",
        city: "Manhattan Beach",
        note: "The pier shows up as a free place to walk, watch, or catch a city event. The December fireworks listing is free to watch.",
        source: "Past issues, including December 9, 2026.",
      },
      {
        name: "Hermosa Beach Pier",
        city: "Hermosa Beach",
        note: "Issues use the pier, the sand south of the pier, and Pier Plaza as free gathering spots.",
        source: "Past issues, including September 11 and December 2, 2026.",
      },
    ],
    links: [
      {
        href: "/this-weekend",
        label: "This weekend's roundup",
        note: "The current issue's free-this-week cards.",
      },
      {
        href: "/directory/museums-aquariums-and-attractions",
        label: "Museums and aquariums",
        note: "Cabrillo and Madrona Marsh sit with the other family attractions in the directory.",
      },
    ],
    closing: [
      "If a card says parking is unknown, this guide leaves it unknown too.",
    ],
  },
  {
    slug: "rainy-day-indoor-play-south-bay",
    path: "/guides/rainy-day-indoor-play-south-bay",
    title: "Rainy Day Indoor Play in the South Bay",
    heading: "Rainy-day indoor play",
    description:
      "Indoor playgrounds and indoor stops from the South Bay directory: Del Amo play spaces, beach-city gyms, Cabrillo aquarium, and the flight museum.",
    intro: [
      "The directory's indoor playgrounds are the rainy-day list South Bay parents actually search. Hours below appear only when the listing has verified hours. Everyone else: check the venue before you drive over.",
      "A few museums and the free aquarium also work when the beach is wet. Those listings are in the directory too.",
    ],
    listingSlugs: [
      "dig-it",
      "jumpify",
      "zoomizoomi-kids-club",
      "gymboree-play-and-music",
      "we-rock-the-spectrum-redondo-beach",
      "owlchemy-play-lab",
      "south-play",
      "adventureplex",
      "cabrillo-marine-aquarium",
      "western-museum-of-flight",
      "battleship-iowa-museum",
    ],
    venues: [
      {
        listingSlug: "dig-it",
        note: "Construction-themed indoor playground at Del Amo.",
      },
      {
        listingSlug: "jumpify",
        note: "Trampoline park at Del Amo Fashion Center. Directory hours: Mon-Sat 10am-8pm, Sun 11am-7pm.",
      },
      {
        listingSlug: "zoomizoomi-kids-club",
        note: "Indoor playground and children's party place near Del Amo.",
      },
      {
        listingSlug: "gymboree-play-and-music",
        note: "Play and music classes for babies and toddlers through age 5.",
      },
      {
        listingSlug: "we-rock-the-spectrum-redondo-beach",
        note: "Sensory-friendly indoor gym in Lawndale that serves special-needs families across the South Bay.",
      },
      {
        listingSlug: "owlchemy-play-lab",
        note: "Indoor play lab inside South Bay Galleria.",
      },
      {
        listingSlug: "south-play",
        note: "Indoor playground in Redondo Beach. Directory hours: Tue-Fri 10am-3pm day play; Sat-Sun private parties.",
      },
      {
        listingSlug: "adventureplex",
        note: "Large indoor/outdoor play facility in Manhattan Beach, run by Beach Cities Health District.",
      },
      {
        listingSlug: "cabrillo-marine-aquarium",
        note: "Free City of LA aquarium at Cabrillo Beach. Tidepool walks are a separate outdoor program.",
      },
      {
        listingSlug: "western-museum-of-flight",
        note: "Aviation museum at Torrance Airport.",
      },
      {
        listingSlug: "battleship-iowa-museum",
        note: "Ticketed battleship museum on the LA Waterfront. The listing does not publish a ticket price.",
      },
    ],
    places: [
      {
        name: "Hermosa Beach Library",
        city: "Hermosa Beach",
        address: "550 Pier Avenue",
        note: "Storytimes and kids' programs here are indoor library visits.",
        source: "Weekly issues, including August 22, 2026.",
      },
      {
        name: "Manhattan Beach Library",
        city: "Manhattan Beach",
        address: "1320 Highland Ave",
        note: "Library programs, including the December 31 noon countdown in the meeting room.",
        source: "December 16, 2026 issue.",
      },
      {
        name: "Redondo Beach Main Library",
        city: "Redondo Beach",
        address: "303 N Pacific Coast Hwy",
        note: "The October issues list a free indoor Halloween carnival for kids and teens at the library.",
        source: "October 21 and October 23, 2026 issues.",
      },
    ],
    links: [
      {
        href: "/directory/indoor-playgrounds-and-play-spaces",
        label: "All indoor playgrounds",
        note: "The directory category with every current indoor play listing.",
      },
      {
        href: "/guides/free-things-to-do-with-kids-south-bay",
        label: "Free things to do with kids",
        note: "Cabrillo and the library programs also sit on the free guide.",
      },
    ],
    closing: [
      "Saturday mornings fill the Del Amo play spaces. The indoor playgrounds category page says to check the age limit and whether drop-in play is separate from party hours.",
    ],
  },
];

const BY_SLUG = new Map(GUIDES.map((guide) => [guide.slug, guide]));

export function guideBySlug(slug: string): Guide | undefined {
  return BY_SLUG.get(slug);
}

export function guidesIndexMetadata() {
  return {
    title: "Guides for Things to Do with Kids in the South Bay",
    description:
      "Evergreen guides for South Bay parents: summer camps, free things to do with kids, and rainy-day indoor play from the directory and weekly issues.",
    path: GUIDES_INDEX_PATH,
  };
}
