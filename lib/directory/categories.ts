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
};

export const CATEGORIES: readonly CategoryDefinition[] = [
  {
    name: "Indoor Playgrounds & Play Spaces",
    slug: "indoor-playgrounds-and-play-spaces",
    schemaType: "EntertainmentBusiness",
    title: "Indoor Playgrounds in Torrance & the South Bay",
    description:
      "Indoor playgrounds in Torrance and the South Bay, from Del Amo play spaces to beach-city gyms. Ages, parties, and drop-in play for local parents.",
    listingLabel: "Indoor Playground",
    searchPhrase: "Indoor playgrounds in Torrance",
    intro: [
      "Indoor playgrounds in Torrance are the rainy-day search South Bay parents run most, and a lot of the answers sit in the Del Amo cluster. The rest are smaller play spaces in the beach cities, including one sensory gym in Lawndale that families drive to from across the South Bay.",
      "Check the age limit, whether drop-in play is separate from party hours, and how crowded a Saturday morning gets before you promise it to a toddler. This list is the places that are actually built for kids, not a mall play corner.",
    ],
  },
  {
    name: "Swim Schools & Lessons",
    slug: "swim-schools-and-lessons",
    schemaType: "SportsActivityLocation",
    title: "Kids Swim Lessons in the South Bay",
    description:
      "Kids swim lessons South Bay families book year-round: Torrance swim schools, the city plunge, and the Y. Compare programs before you enroll.",
    listingLabel: "Kids Swim Lessons",
    searchPhrase: "Kids swim lessons in the South Bay",
    intro: [
      "Kids swim lessons South Bay parents compare are not all the same kind of class. Purpose-built schools near Del Amo enroll on their own calendar, while the city plunge and the Torrance-South Bay Y run community sessions in shared pools.",
      "Ask about class size, the youngest age they will take, and whether the pool is heated. Lessons here run all year, so a waitlist in spring is normal rather than a sign you missed the only session.",
    ],
  },
  {
    name: "Dance Studios",
    slug: "dance-studios",
    schemaType: "SportsActivityLocation",
    title: "Kids Dance Studios in Torrance & the South Bay",
    description:
      "Dance studios for kids in Torrance, Redondo Beach, Hermosa Beach, and Lomita. Ballet, tap, hip hop, and toddler classes from local studios.",
    listingLabel: "Dance Studio",
    searchPhrase: "Kids dance studios in Torrance",
    intro: [
      "Kids dance studios in Torrance and the beach cities cover toddler creative movement through teen technique: ballet, tap, hip hop, and a few studios that also teach music. Recital season is when the searches spike, but the fit shows up in a regular Tuesday class.",
      "Ask what a trial class looks like, which ages share a room, and whether you are signing up for a session or a full year. The studios on this page are in Torrance, Redondo Beach, Hermosa Beach, and Lomita.",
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
    title: "Kids Gymnastics in Torrance",
    description:
      "Kids gymnastics in Torrance: tumbling, fitness classes, and team gyms. Parent-and-tot through elementary, plus gyms that host birthday parties.",
    listingLabel: "Kids Gymnastics",
    searchPhrase: "Kids gymnastics in Torrance",
    intro: [
      "Kids gymnastics in Torrance runs from parent-and-tot franchises to team training gyms, with a kids fitness studio mixed in. The useful split is recreational class versus competitive team, and whether the gym also hosts birthday parties.",
      "Ages start around walking for some of the franchises and go through elementary school. Ask which class is actually a first class, and whether camp weeks use the same coaches as the school-year program.",
    ],
  },
  {
    name: "Birthday Party Venues & Family Entertainment",
    slug: "birthday-party-venues-and-family-entertainment",
    schemaType: "EntertainmentBusiness",
    title: "Kids Birthday Party Venues in Torrance",
    description:
      "Kids birthday party venues in Torrance and the South Bay: arcades, bowling, and indoor playgrounds that host family parties.",
    listingLabel: "Birthday Party Venue",
    searchPhrase: "Kids birthday party venues in Torrance",
    intro: [
      "Kids birthday party venues in Torrance are the places parents book when the question is where, not what. This page has the two Chuck E. Cheese locations, arcades, bowling, and an inflatable gym in El Segundo that South Bay families treat as a local.",
      "Check the guest minimum, whether you can bring a cake, and how much of the package is reserved space versus open arcade play. Party prices move, so confirm the current package with the venue.",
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
    title: "Pediatric Dentists in Torrance",
    description:
      "Pediatric dentists in Torrance and the South Bay. Children-focused dental and orthodontic practices, with addresses and phones.",
    listingLabel: "Pediatric Dentist",
    searchPhrase: "Pediatric dentists in Torrance",
    intro: [
      "Pediatric dentists in Torrance are a long relationship, so this page sticks to practices that treat children as the point of the office. They cluster near Torrance Memorial and along Hawthorne in South Torrance.",
      "Ask the age they want for a first visit, and whether orthodontics is in the same office or a referral. A themed waiting room is not the same thing as a pediatric specialist, and these listings are the specialist offices.",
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
    title: "Youth Sports & Leagues in Torrance",
    description:
      "Youth sports and leagues in Torrance: little league, girls softball, and youth football and cheer. Community programs for registration season.",
    listingLabel: "Youth Sports League",
    searchPhrase: "Youth sports leagues in Torrance",
    intro: [
      "Youth sports leagues in Torrance on this page are volunteer-run: baseball, girls softball, and youth football and cheer. Registration season is when families go looking, and the mailing address is not always the field where you show up on Saturday.",
      "Use the league site for the current sign-up window, age divisions, and the field. These listings are here so the leagues are easy to find, not as a ranking of teams.",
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
