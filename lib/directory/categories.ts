export type CategorySection = {
  heading: string;
  paragraphs: readonly string[];
};

export type CategoryDefinition = {
  name: string;
  slug: string;
  schemaType: string;
  /** Document title, before the site-name template. */
  title: string;
  /** Unique meta description, including a local search phrase. */
  description: string;
  /** Short label used in listing titles, such as "Indoor Playground". */
  listingLabel: string;
  /** Phrase woven into listing meta descriptions. */
  searchPhrase: string;
  intro: readonly string[];
  /** Optional parent-decision sections with H2s, grounded in listing records. */
  sections?: readonly CategorySection[];
};

export const CATEGORIES: readonly CategoryDefinition[] = [
  {
    name: "Indoor Playgrounds & Play Spaces",
    slug: "indoor-playgrounds-and-play-spaces",
    schemaType: "EntertainmentBusiness",
    title: "Best Indoor Playgrounds in Torrance & the South Bay (LA)",
    description:
      "Indoor playgrounds in Torrance and the South Bay (LA). Compare Del Amo play spaces, Redondo Beach and Lawndale gyms, and AdventurePlex in Manhattan Beach.",
    listingLabel: "Indoor Playground",
    searchPhrase: "Indoor playgrounds in Torrance",
    intro: [
      "Indoor playgrounds in Torrance on this list cluster around Del Amo, with more play spaces in Redondo Beach, Lawndale, and Manhattan Beach. Four listings are in Torrance, two in Redondo Beach, one in Lawndale, and one in Manhattan Beach.",
      "The listings are not the same kind of visit. DIG IT is a construction-themed indoor playground at Del Amo with parties and camps. Jumpify is a trampoline park at Del Amo Fashion Center. Gymboree Play & Music lists play and music classes for babies and toddlers through age 5. AdventurePlex is a large indoor/outdoor play facility run by Beach Cities Health District.",
    ],
    sections: [
      {
        heading: "Indoor playgrounds in Torrance near Del Amo",
        paragraphs: [
          "DIG IT at 3525 W Carson St Suite 173 is listed as a construction-themed indoor playground at Del Amo, with parties and camps. Jumpify at 3525 W Carson St is listed as a trampoline park at Del Amo Fashion Center. Its listing hours are Mon-Sat 10am-8pm and Sun 11am-7pm.",
          "Zoomizoomi Kids Club at 21800 Hawthorne Blvd #705 is listed as an indoor playground and children's party place near Del Amo. Gymboree Play & Music at 22724 Hawthorne Blvd lists play and music classes for babies/toddlers through age 5.",
        ],
      },
      {
        heading: "Play spaces in Redondo Beach, Lawndale, and Manhattan Beach",
        paragraphs: [
          "In Redondo Beach, Owlchemy Play Lab at 1815 Hawthorne Blvd Ste 280 is listed as an indoor play lab inside South Bay Galleria. South Play at 903 N Catalina Ave is listed as an indoor playground in Redondo Beach, with hours Tue-Fri 10am-3pm for day play and Sat-Sun for private parties.",
          "We Rock the Spectrum - Redondo Beach is located in Lawndale at 4451 Redondo Beach Blvd, 2nd Floor B. The listing describes a sensory-friendly indoor gym and play space that serves special-needs families across the South Bay.",
          "AdventurePlex at 1701 Marine Ave in Manhattan Beach is listed as a large indoor/outdoor play facility run by Beach Cities Health District.",
        ],
      },
      {
        heading: "Ages, parties, and hours listed here",
        paragraphs: [
          "The only age range on this page is Gymboree Play & Music, which lists babies/toddlers through age 5. Party notes appear on DIG IT, Zoomizoomi Kids Club, and South Play. Published hours appear only for Jumpify and South Play. Other listings do not include hours, prices, or parking in this directory, so confirm those details with the business.",
        ],
      },
    ],
  },
  {
    name: "Swim Schools & Lessons",
    slug: "swim-schools-and-lessons",
    schemaType: "SportsActivityLocation",
    title: "Best Swim Schools in Torrance & the South Bay (LA)",
    description:
      "Kids swim schools in Torrance and the South Bay (LA). Compare Del Amo swim schools, the city plunge, South Bay Aquatics, and the Torrance-South Bay YMCA.",
    listingLabel: "Kids Swim Lessons",
    searchPhrase: "Kids swim lessons in the South Bay",
    intro: [
      "Kids swim lessons on this page are five Torrance listings: two schools near Del Amo, the city plunge, South Bay Aquatics, and the Torrance-South Bay YMCA. South Bay Aquatics also lists an Indoor Swim School location in Redondo Beach.",
      "The pools are not described the same way. Big Blue Swim School is listed as a purpose-built kids' swim school at Del Amo. SafeSplash Swim School lists lessons inside a host pool near Del Amo. The Victor E. Benstead Plunge lists youth swim lessons, plus private and adaptive lessons, at a heated Olympic-size outdoor pool that is open year-round.",
    ],
    sections: [
      {
        heading: "Swim schools near Del Amo",
        paragraphs: [
          "Big Blue Swim School at 21880 Hawthorne Blvd Ste 323 is listed as a purpose-built kids' swim school at Del Amo. SafeSplash Swim School at 21501 Hawthorne Blvd is listed as a franchise swim school with lessons inside a host pool near Del Amo.",
        ],
      },
      {
        heading: "City, YMCA, and local swim programs in Torrance",
        paragraphs: [
          "Victor E. Benstead Plunge — Youth Swim Lessons at 3331 Torrance Blvd lists City of Torrance aquatics: youth swim lessons, plus private and adaptive lessons, at the heated Olympic-size outdoor pool, open year-round.",
          "South Bay Aquatics at 2433 Moreton St is listed as an established local swim program that also runs the Indoor Swim School location in Redondo Beach. Torrance-South Bay YMCA at 2900 Sepulveda Blvd lists swim lessons plus youth sports and preschool.",
        ],
      },
      {
        heading: "Indoor schools, a host pool, and an outdoor plunge",
        paragraphs: [
          "Big Blue is the listing that describes a purpose-built kids' swim school. SafeSplash describes lessons inside a host pool. The Plunge is the listing that describes a heated outdoor pool and year-round operation. South Bay Aquatics is the listing that names an indoor swim school in Redondo Beach. Hours, prices, and parking are not on these listings.",
        ],
      },
    ],
  },
  {
    name: "Dance Studios",
    slug: "dance-studios",
    schemaType: "SportsActivityLocation",
    title: "Best Dance Studios in Torrance & the South Bay (LA)",
    description:
      "Kids dance studios in Torrance and the South Bay (LA). Compare Torrance, Redondo Beach, Hermosa Beach, and Lomita studios, including toddler classes and ballet.",
    listingLabel: "Dance Studio",
    searchPhrase: "Kids dance studios in Torrance",
    intro: [
      "Kids dance studios on this page sit in four cities: two in Torrance, two in Redondo Beach, one in Hermosa Beach, and one in Lomita. The listings cover toddler and kids' dance, teen classes, ballet, and one Hermosa Beach studio that also teaches music.",
      "Creation Station Dance lists developmental dance for toddlers and kids, including ballet, tap, and hip hop. Rise Academy of Dance is listed as a ballet-focused academy in Redondo Beach. Fusion Studios lists kids' and teen dance classes in South Torrance. Ask each studio which ages share a class before you enroll.",
    ],
    sections: [
      {
        heading: "Dance studios in Torrance",
        paragraphs: [
          "Creation Station Dance at 2370 Crenshaw Blvd lists developmental dance for toddlers/kids, including ballet, tap, and hip hop. Fusion Studios at 22236 Palos Verdes Blvd lists kids' and teen dance classes in South Torrance.",
        ],
      },
      {
        heading: "Dance studios in Redondo Beach, Hermosa Beach, and Lomita",
        paragraphs: [
          "Redondo Beach: Dance 1 at 2228 Artesia Blvd is listed as a long-running Redondo Beach dance studio. Rise Academy of Dance at 633A N Pacific Coast Hwy is listed as a ballet-focused academy in Redondo Beach.",
          "Hermosa Beach: School of Dance and Music at 1151 Aviation Blvd lists dance plus music lessons.",
          "Lomita: South Bay Dance Center at 24823 Western Ave lists dance classes serving Lomita/Torrance families.",
        ],
      },
      {
        heading: "Toddler classes, ballet, and music",
        paragraphs: [
          "The listing that names toddler classes is Creation Station Dance. The listing that names ballet as its focus is Rise Academy of Dance. School of Dance and Music is the studio on this page that lists both dance and music lessons. Other studios describe kids', teen, or general dance classes without those extra details.",
        ],
      },
    ],
  },
  {
    name: "Martial Arts",
    slug: "martial-arts",
    schemaType: "SportsActivityLocation",
    title: "Kids Martial Arts in Torrance",
    description:
      "Kids martial arts in Torrance, including jiu-jitsu and aikido. Addresses and phones for schools with youth classes in the South Bay.",
    listingLabel: "Kids Martial Arts",
    searchPhrase: "Kids martial arts in Torrance",
    intro: [
      "Kids martial arts in Torrance lean hard toward jiu-jitsu, with a city aikido program as the lower-cost community option. This page is short on purpose: only schools we could place at a real Torrance address.",
      "Where a phone or website could not be verified, the field is blank rather than guessed. Ask about the youngest kids class and whether sparring is part of it before you buy a uniform.",
    ],
  },
  {
    name: "Gymnastics, Tumbling & Kids Fitness",
    slug: "gymnastics-tumbling-and-kids-fitness",
    schemaType: "SportsActivityLocation",
    title: "Best Gymnastics & Kids Fitness in Torrance & the South Bay (LA)",
    description:
      "Kids gymnastics and fitness in Torrance and the South Bay (LA). Compare Torrance gyms, a team club, and studios that list ages, camps, or parties.",
    listingLabel: "Kids Gymnastics",
    searchPhrase: "Kids gymnastics in Torrance",
    intro: [
      "Kids gymnastics in Torrance on this page is seven listings, all with Torrance addresses. The set includes gymnastics centers, a club with recreational and team programs, and kids' fitness studios.",
      "Ages appear on two listings: The Little Gym of Torrance lists 4 months-12 years, and KidStrong Torrance lists ages walking-11. Parties are listed at The Little Gym of Torrance and My Gym Torrance. My Gym Torrance also lists camps. Confirm class type and current schedule with the gym.",
    ],
    sections: [
      {
        heading: "Gymnastics and fitness listings across Torrance",
        paragraphs: [
          "Hawthorne Blvd: The Little Gym of Torrance at 21203 Hawthorne Blvd and Aerial Gymnastics Club - Torrance at 23036 Hawthorne Blvd. Aerial lists recreational and team programs.",
          "South Torrance and nearby streets: Fit Kids Gymnastics Center at 3858 Sepulveda Blvd is listed as a gymnastics center in South Torrance. My Gym Torrance is at 3511 Pacific Coast Hwy. KidStrong Torrance is at 25355 Crenshaw Blvd.",
          "Old Torrance and Carson St: Flight School Gymnastics at 503 Van Ness Ave is listed as a gymnastics training facility in Old Torrance. Gymnastics Kids Club at 1951 W Carson St is listed as kids' gymnastics on Carson St.",
        ],
      },
      {
        heading: "Ages, camps, parties, and team programs",
        paragraphs: [
          "The Little Gym of Torrance lists gymnastics, dance, and sports prep for 4 months-12 years, plus parties. KidStrong Torrance lists kids' fitness and athletic development for ages walking-11. My Gym Torrance lists kids' fitness classes, camps, and parties.",
          "Aerial Gymnastics Club - Torrance is the listing that names both recreational and team programs. Fit Kids Gymnastics Center, Flight School Gymnastics, and Gymnastics Kids Club describe gymnastics centers or training without listing ages, camps, or parties in this directory.",
        ],
      },
    ],
  },
  {
    name: "Birthday Party Venues & Family Entertainment",
    slug: "birthday-party-venues-and-family-entertainment",
    schemaType: "EntertainmentBusiness",
    title: "Best Birthday Party Venues in Torrance & the South Bay (LA)",
    description:
      "Kids birthday party venues in Torrance and the South Bay (LA). Compare Torrance arcades and bowling, Scooter's Jungle in El Segundo, and Level Up Bowl.",
    listingLabel: "Birthday Party Venue",
    searchPhrase: "Kids birthday party venues in Torrance",
    intro: [
      "Kids birthday party venues on this page include four Torrance listings plus Scooter's Jungle in El Segundo and Level Up Bowl & Bistro in Rolling Hills Estates. The Torrance set is two Chuck E. Cheese locations, Lucky Strike Torrance, and Dave & Buster's Torrance.",
      "Listings describe arcades, bowling, an arcade restaurant at Del Amo, and an inflatable indoor party playground. Party packages and prices are not on these listings, so confirm the current package with the venue.",
    ],
    sections: [
      {
        heading: "Party venues in Torrance",
        paragraphs: [
          "Chuck E. Cheese - Torrance North at 16920 Prairie Ave is listed as an arcade and birthday party venue. Chuck E. Cheese - Torrance South at 2821 Pacific Coast Hwy is listed as the second Torrance location of the party and arcade chain.",
          "Lucky Strike Torrance at 21915 S Western Ave is listed as bowling and arcade that hosts kids' birthday parties. Dave & Buster's Torrance at 21880 Hawthorne Blvd is listed as an arcade and restaurant at Del Amo with group and party packages.",
        ],
      },
      {
        heading: "Party venues in El Segundo and Rolling Hills Estates",
        paragraphs: [
          "Scooter's Jungle at 606 Hawaii St in El Segundo is listed as an inflatable indoor party playground and a go-to South Bay birthday venue, just north of Manhattan Beach. Level Up Bowl & Bistro at 550 Deep Valley Dr in Rolling Hills Estates is listed as boutique bowling at The Promenade, Palos Verdes, with family parties.",
        ],
      },
      {
        heading: "Arcades, bowling, and inflatable play",
        paragraphs: [
          "Arcade-focused listings are the two Chuck E. Cheese locations and Dave & Buster's Torrance. Bowling listings are Lucky Strike Torrance and Level Up Bowl & Bistro. Scooter's Jungle is the inflatable indoor party playground on this page. None of these listings publish party prices or parking notes here.",
        ],
      },
    ],
  },
  {
    name: "Kids' Haircuts",
    slug: "kids-haircuts",
    schemaType: "HairSalon",
    title: "Kids Haircuts in the South Bay",
    description:
      "Kids haircuts in the South Bay, including Torrance, Manhattan Beach, and Redondo Beach. Dedicated children salons and first-haircut studios.",
    listingLabel: "Kids Haircuts",
    searchPhrase: "Kids haircuts in the South Bay",
    intro: [
      "Kids haircuts in the South Bay are a short list because dedicated children salons are scarce, especially in Torrance proper. The beach cities have more first-haircut studios with a play corner.",
      "Saturday books up. Call or use the salon booking page before you drive over with a freshly napped toddler, and ask whether a first haircut includes the certificate they will want for the photo.",
    ],
  },
  {
    name: "Tutoring & Learning Centers",
    slug: "tutoring-and-learning-centers",
    schemaType: "EducationalOrganization",
    title: "Tutoring & Learning Centers in Torrance",
    description:
      "Tutoring and learning centers in Torrance and Lomita, including math and reading franchises and a local educational therapy practice.",
    listingLabel: "Tutoring Center",
    searchPhrase: "Tutoring in Torrance",
    intro: [
      "Tutoring in Torrance on this page is mostly math and reading centers, plus one educational therapy practice. A franchise center class and a one-to-one therapy session are different kinds of help, even when both say they cover homework.",
      "Kumon has more than one South Bay location here, on purpose: each address is its own listing. Ask which grades they actually enroll and whether you are booking a subject class or an individual session.",
    ],
  },
  {
    name: "Pediatric Dentists & Orthodontists",
    slug: "pediatric-dentists-and-orthodontists",
    schemaType: "Dentist",
    title: "Best Pediatric Dentists in Torrance & the South Bay (LA)",
    description:
      "Pediatric dentists in Torrance and the South Bay (LA). Compare five Torrance practices, including one combined dentistry and orthodontics office.",
    listingLabel: "Pediatric Dentist",
    searchPhrase: "Pediatric dentists in Torrance",
    intro: [
      "Pediatric dentists in Torrance on this page are five practices whose listings describe children-focused dental care. All five addresses are in Torrance: two on Torrance Blvd, one on Sepulveda Blvd, and two on Hawthorne Blvd.",
      "Use the listings to compare what each office says about itself. Torrance Pediatric Dentistry and Orthodontics is the only listing that describes combined pediatric dentistry and orthodontics. The others describe pediatric or children's dental practices. Confirm first-visit age and whether orthodontics is in the same office before you book.",
    ],
    sections: [
      {
        heading: "Pediatric dental offices by Torrance street",
        paragraphs: [
          "On Torrance Blvd: Torrance Pediatric Dentistry and Orthodontics at 3565 Torrance Blvd Ste B, listed as a combined pediatric dentistry and orthodontics practice, and Dentistry for Kids South Bay at 3661 Torrance Blvd #105, listed as a pediatric dental practice near Torrance Memorial.",
          "On Sepulveda Blvd: Magicland Children's Dental of Torrance at 3820 Sepulveda Blvd, listed as a themed children's dental office.",
          "On Hawthorne Blvd: HulaGrins Pediatric Dentistry at 22330 Hawthorne Blvd Ste 312, listed as pediatric dentistry in South Torrance, and South Bay Pediatric Dentistry at 23727 Hawthorne Blvd, listed as a pediatric dental practice on Hawthorne Blvd.",
        ],
      },
      {
        heading: "Dentistry and orthodontics on this list",
        paragraphs: [
          "Only one listing on this page describes both services in the same practice: Torrance Pediatric Dentistry and Orthodontics. Magicland Children's Dental of Torrance, Dentistry for Kids South Bay, HulaGrins Pediatric Dentistry, and South Bay Pediatric Dentistry are listed as children's or pediatric dental offices. Ask each office whether orthodontics is handled there or referred out.",
        ],
      },
    ],
  },
  {
    name: "Preschools & Childcare",
    slug: "preschools-and-childcare",
    schemaType: "ChildCare",
    title: "Preschools & Childcare in Torrance",
    description:
      "Preschools and childcare in Torrance, from Montessori programs to neighborhood schools. A starting list for families comparing South Bay waitlists.",
    listingLabel: "Preschool",
    searchPhrase: "Preschools in Torrance",
    intro: [
      "Preschools in Torrance are the highest-stakes search in this directory, and this page is a list, not a ranking. It includes Montessori programs, a neighborhood preschool, and a national childcare center.",
      "Tour in person. Ask about ratios, the current age groups, and the real waitlist, then confirm anything that matters with the school. A directory listing is not an enrollment offer.",
    ],
  },
  {
    name: "Family Restaurants",
    slug: "family-restaurants",
    schemaType: "Restaurant",
    title: "Family Restaurants in Torrance",
    description:
      "Family restaurants in Torrance with room for kids: a bakery, burger spots, a neighborhood Italian, a breakfast cafe, and a steakhouse.",
    listingLabel: "Family Restaurant",
    searchPhrase: "Family restaurants in Torrance",
    intro: [
      "Family restaurants in Torrance, for this page, means places built for a table with kids, not a restaurant that will tolerate a high chair if you ask nicely. The list is short and local: burgers, a bakery institution, Italian, breakfast, and a steakhouse with a salad bar.",
      "Kids menus and hours change. Check the restaurant before you load the car, especially for an early dinner with a toddler bedtime on the clock.",
    ],
  },
  {
    name: "Museums, Aquariums & Attractions",
    slug: "museums-aquariums-and-attractions",
    schemaType: "Museum",
    title: "Museums & Aquariums for Kids in the South Bay",
    description:
      "Museums and aquariums for kids in the South Bay, from Cabrillo Marine Aquarium in San Pedro to Madrona Marsh in Torrance.",
    listingLabel: "Family Attraction",
    searchPhrase: "Museums and aquariums for kids in the South Bay",
    intro: [
      "Museums and aquariums for kids in the South Bay are the stops the weekly email keeps coming back to: Cabrillo, Madrona Marsh, the Western Museum of Flight, and the Battleship IOWA. Two of them are free or donation-based city and nonprofit sites.",
      "Tidepools, nature walks, and ship tours do not run on the same schedule as the building hours. Check the day program before you go, and use the listing here when you want the place itself rather than a single event.",
    ],
  },
  {
    name: "Music Lessons",
    slug: "music-lessons",
    schemaType: "EducationalOrganization",
    title: "Music Lessons for Kids in Torrance",
    description:
      "Music lessons for kids in Torrance: piano, guitar, and group classes from local studios and a Yamaha music school.",
    listingLabel: "Music Lessons",
    searchPhrase: "Music lessons for kids in Torrance",
    intro: [
      "Music lessons for kids in Torrance start young, in group classes or a private half hour. This page is piano, guitar, and general music studios along Hawthorne and Torrance Boulevard.",
      "Ask about instrument rental, the shortest trial, and whether beginners share a class. One dance studio in Hermosa also teaches music; it lives on the dance page because that is its primary listing.",
    ],
  },
  {
    name: "Youth Sports & Leagues",
    slug: "youth-sports-and-leagues",
    schemaType: "SportsOrganization",
    title: "Best Youth Sports & Leagues in Torrance & the South Bay (LA)",
    description:
      "Youth sports leagues in Torrance and the South Bay (LA). Compare three Little League programs, Torrance girls softball, and youth tackle football and cheer.",
    listingLabel: "Youth Sports League",
    searchPhrase: "Youth sports leagues in Torrance",
    intro: [
      "Youth sports leagues on this page are five Torrance listings: Torrance Little League, North Torrance Little League, Riviera Little League, Torrance Girls Softball League, and Torrance Youth Football and Cheer (Panthers).",
      "Three listings are youth baseball. One is girls' softball at the Torrance sports complex. One is youth tackle football and cheer. Use the league website on each listing for the current sign-up window, age divisions, and field location.",
    ],
    sections: [
      {
        heading: "Little League programs in Torrance",
        paragraphs: [
          "Torrance Little League at 1740 Plaza del Amo is listed as a youth baseball league. North Torrance Little League at 2606 W 182nd St is listed as youth baseball in North Torrance. Riviera Little League at 23701 Ocean Ave is listed as youth baseball in South Torrance/Riviera.",
        ],
      },
      {
        heading: "Softball, football, and cheer",
        paragraphs: [
          "Torrance Girls Softball League at 3420 W 229th Pl is listed as a girls' softball league at the Torrance sports complex. Torrance Youth Football and Cheer (Panthers) at 24325 Crenshaw Blvd is listed as youth tackle football and cheer.",
        ],
      },
      {
        heading: "Addresses on these league listings",
        paragraphs: [
          "Each league listing shows the street address stored in this directory. Registration dates, age divisions, and game fields are not in the listing records, so confirm those on the league site before you go.",
        ],
      },
    ],
  },
];

const BY_SLUG = new Map(CATEGORIES.map((category) => [category.slug, category]));
const BY_NAME = new Map(CATEGORIES.map((category) => [category.name, category]));

export function categoryBySlug(slug: string): CategoryDefinition | undefined {
  return BY_SLUG.get(slug);
}

export function categoryByName(name: string): CategoryDefinition | undefined {
  return BY_NAME.get(name);
}

export const SCHEMA_TYPE_OVERRIDES: Record<string, string> = {
  "cabrillo-marine-aquarium": "Aquarium",
  "madrona-marsh-preserve-and-nature-center": "Park",
};

export const LISTING_LABEL_OVERRIDES: Record<string, string> = {
  "cabrillo-marine-aquarium": "Aquarium",
  "madrona-marsh-preserve-and-nature-center": "Nature Preserve",
  "western-museum-of-flight": "Museum",
  "battleship-iowa-museum": "Museum",
};
