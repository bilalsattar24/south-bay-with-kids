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
      "South Bay summer camp starting points: DIG IT, My Gym Torrance, and AdventurePlex, plus Torrance and Manhattan Beach rec pages.",
    intro: [
      "If summer camp planning is already on your mind, start here. This guide highlights local South Bay spots and city recreation pages to check ahead of spring registration.",
      "Each program sets its own weeks, prices, and sign-up windows, so look at the venue or city page before you plan around a date. The links below also lead to related year-round directory categories you can use any time of year.",
    ],
    listingSlugs: ["dig-it", "my-gym-torrance", "adventureplex"],
    venues: [
      {
        listingSlug: "dig-it",
        note: "Construction-themed indoor playground at Del Amo that hosts parties and camps.",
      },
      {
        listingSlug: "my-gym-torrance",
        note: "Kids' fitness classes, camps, and parties in Torrance.",
      },
      {
        listingSlug: "adventureplex",
        note: "Large indoor/outdoor play facility in Manhattan Beach, run by Beach Cities Health District, with parties, camps, and drop-in play.",
      },
    ],
    places: [],
    links: [
      {
        href: "https://torrance.rec.us",
        label: "Torrance recreation registration",
        note: "City of Torrance recreation sign-ups, including programs families register for through the year.",
      },
      {
        href: "https://www.manhattanbeach.gov/departments/parks-and-recreation/special-events",
        label: "Manhattan Beach Parks and Recreation",
        note: "The city's Parks and Recreation pages for Manhattan Beach family programs and events.",
      },
      {
        href: "/directory/gymnastics-tumbling-and-kids-fitness",
        label: "Kids gymnastics in Torrance",
        note: "Year-round gymnastics and kids' fitness listings in Torrance, including My Gym Torrance.",
      },
      {
        href: "/directory/indoor-playgrounds-and-play-spaces",
        label: "Indoor playgrounds in Torrance and the South Bay",
        note: "The full indoor-play list, including DIG IT and AdventurePlex.",
      },
    ],
    closing: [
      "When a camp or rec week is on the calendar, it shows up in the weekly email and on the latest weekend page.",
    ],
  },
  {
    slug: "free-things-to-do-with-kids-south-bay",
    path: "/guides/free-things-to-do-with-kids-south-bay",
    title: "Free Things to Do with Kids in the South Bay",
    heading: "Free things to do with kids",
    description:
      "Free South Bay outings for kids: Cabrillo Marine Aquarium, Madrona Marsh, library storytimes, Wilson Park trains, and the beach piers.",
    intro: [
      "Looking for a low-cost outing around the South Bay? These free and donation-based places are easy to come back to. Parking is separate, and a few aquarium visits ask for a suggested donation that is not required.",
      "Festivals come and go. For what is free this week, check the latest weekend page.",
    ],
    listingSlugs: [
      "cabrillo-marine-aquarium",
      "madrona-marsh-preserve-and-nature-center",
    ],
    venues: [
      {
        listingSlug: "cabrillo-marine-aquarium",
        note: "A free City of LA aquarium at Cabrillo Beach. A suggested donation of $10 adult / $5 child is not required, and Cabrillo Beach parking is $3/hour up to $9 a day.",
      },
      {
        listingSlug: "madrona-marsh-preserve-and-nature-center",
        note: "A free nature preserve with kids' programs in Torrance, including Friday Fun and nature walks at the Nature Center.",
      },
    ],
    places: [
      {
        name: "Hermosa Beach Library",
        city: "Hermosa Beach",
        address: "550 Pier Avenue",
        note: "Free storytimes and kids' programs here, including Smarty Pants Storytime.",
        source: "Weekly issues, including August 22 and August 28, 2026.",
      },
      {
        name: "Manhattan Beach Library",
        city: "Manhattan Beach",
        address: "1320 Highland Ave",
        note: "Free library programs here, including Saturday Storytime and the Noon Year's Eve party for ages 2–12 with a parent or caregiver.",
        source: "September 4 and December 16, 2026 issues.",
      },
      {
        name: "North Torrance Library",
        city: "Torrance",
        note: "Family Storytime at North Torrance Library is a free kids' program.",
        source: "September 11 and September 18, 2026 issues.",
      },
      {
        name: "Wilson Park",
        city: "Torrance",
        address: "2200 Crenshaw Blvd",
        note: "The Southern California Live Steamers offer free rides on regular run days. Holiday train tickets are a separate paid event.",
        source: "December 16, 2026 issue.",
      },
      {
        name: "Manhattan Beach Pier",
        city: "Manhattan Beach",
        note: "A free place to walk, watch, or catch a city event. The December fireworks are free to watch.",
        source: "Past issues, including December 9, 2026.",
      },
      {
        name: "Hermosa Beach Pier",
        city: "Hermosa Beach",
        note: "The pier, the sand south of the pier, and Pier Plaza are free gathering spots.",
        source: "Past issues, including September 11 and December 2, 2026.",
      },
    ],
    links: [
      {
        href: "/this-weekend",
        label: "This weekend's roundup",
        note: "This week's free outings, with parking and cost on each card.",
      },
      {
        href: "/directory/museums-aquariums-and-attractions",
        label: "Museums and aquariums",
        note: "Cabrillo, Madrona Marsh, and other family attractions around the South Bay.",
      },
    ],
    closing: [
      "If a place does not list parking details, check with the venue before you go.",
    ],
  },
  {
    slug: "rainy-day-indoor-play-south-bay",
    path: "/guides/rainy-day-indoor-play-south-bay",
    title: "Rainy Day Indoor Play in the South Bay",
    heading: "Rainy-day indoor play",
    description:
      "Indoor playgrounds and indoor stops around the South Bay: Del Amo play spaces, beach-city gyms, Cabrillo aquarium, and the flight museum.",
    intro: [
      "When the beach is wet, indoor playgrounds around Torrance and the South Bay are an easy backup. Hours appear below when a listing includes them. Otherwise, check the venue before you drive over.",
      "A few museums and the free aquarium also make a good rainy-day stop.",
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
        note: "Trampoline park at Del Amo Fashion Center.",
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
        note: "Indoor playground in Redondo Beach.",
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
        note: "Ticketed battleship museum on the LA Waterfront. Check current ticket prices with the museum.",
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
        note: "The library has hosted a free indoor Halloween carnival for kids and teens.",
        source: "October 21 and October 23, 2026 issues.",
      },
    ],
    links: [
      {
        href: "/directory/indoor-playgrounds-and-play-spaces",
        label: "All indoor playgrounds",
        note: "Every current indoor play listing around Torrance and the South Bay.",
      },
      {
        href: "/guides/free-things-to-do-with-kids-south-bay",
        label: "Free things to do with kids",
        note: "Cabrillo and the library programs are also on the free-things guide.",
      },
    ],
    closing: [
      "Saturday mornings fill the Del Amo play spaces. Check the age limit and whether drop-in play is separate from party hours.",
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
