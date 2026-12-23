import type { Faq } from "./services";

export interface Area {
  slug: string;
  name: string;
  /** Short local description for the areas table. */
  note: string;
  /** One of the client's 10 named cities (shown first, linked in the footer and dropdown). */
  featured?: boolean;
  /** Page hero intro. */
  intro: string;
  /** "Where we find bees in <city>" paragraph. */
  findBees: string;
  /** A local paragraph for the "why call us" section. */
  local: string;
  /** Service slugs most relevant here, first one leads the page. */
  services: string[];
  /** Nearby area slugs. */
  nearby: string[];
  faqs: Faq[];
}

const WALL = "bees-in-walls";
const ROOF = "bees-in-roofs-soffits";
const TREE = "bees-in-trees";
const SWARM = "bee-swarm-removal";
const LIVE = "live-bee-removal";
const EMERG = "emergency-bee-removal";
const COMB = "honeycomb-removal-repair";
const COMM = "commercial-hoa-bee-removal";
const PROOF = "bee-proofing-prevention";
const HIVE = "beehive-removal";
const RESCUE = "bee-rescue-relocation";

export const AREAS: Area[] = [
  {
    slug: "boynton-beach-fl",
    name: "Boynton Beach",
    featured: true,
    note: "Our home base on Lake Drive, from the Intracoastal to the western communities.",
    intro:
      "Palm Beach Bee Removal is based right here in Boynton Beach, on Lake Drive. That means live bee removal, swarm collection and 24/7 emergency help for the whole city, from the Intracoastal to the gated communities out west.",
    findBees:
      "East of I-95, Boynton Beach has plenty of older block-and-stucco homes with wooden soffits, vented eaves and mature trees, and those are where we find established colonies most often. Out west, the newer gated communities bring tile roofs, screened lanais and in-ground irrigation and meter boxes, which swarms love in spring. Along the Intracoastal, salt air wears down caulk and screens, opening the small gaps scout bees look for.",
    local:
      "Because we are based in Boynton Beach, this is the city we know best and reach fastest. Neighbors, HOAs and businesses along Federal Highway, Congress Avenue and Boynton Beach Boulevard all call the same local number.",
    services: [LIVE, ROOF, WALL, SWARM, EMERG, PROOF],
    nearby: ["ocean-ridge-fl", "hypoluxo-fl", "delray-beach-fl", "golf-fl"],
    faqs: [
      {
        q: "Are you really local to Boynton Beach?",
        a: "Yes. Palm Beach Bee Removal is based at 103 Lake Drive Ext. in Boynton Beach, and the city is our home turf.",
      },
      {
        q: "Do you work in the gated communities west of I-95?",
        a: "Yes. We work in communities across west Boynton Beach and coordinate with HOAs and gate staff for access.",
      },
    ],
  },
  {
    slug: "boca-raton-fl",
    name: "Boca Raton",
    featured: true,
    note: "Mediterranean barrel-tile homes, golf communities and oceanfront condos.",
    intro:
      "Live bee removal across Boca Raton, from the barrel-tile neighborhoods near Mizner Park to the country-club communities west of the Turnpike and the condo towers on A1A. Call any time, day or night.",
    findBees:
      "Boca Raton's Mediterranean style is beautiful and bee-friendly. Barrel and S-tile roofs leave hollow channels above the roof deck, and decorative columns, arches and stucco cornices often hide hollow spaces. In the golf communities, colonies turn up in pool-cage gutters, landscape lighting boxes and the boots of the palms lining the fairways.",
    local:
      "Many Boca Raton homes sit in managed communities, so we are used to working with property managers, gate access and HOA rules, and to keeping work tidy around landscaped entrances and pool decks.",
    services: [ROOF, LIVE, COMM, TREE, COMB, EMERG],
    nearby: ["highland-beach-fl", "delray-beach-fl", "boynton-beach-fl", "gulf-stream-fl"],
    faqs: [
      {
        q: "Can you remove bees from under barrel tile without breaking it?",
        a: "Tiles are lifted by hand, stacked and re-set. Old tile can be brittle, so if any are already cracked we show you before they go back.",
      },
      {
        q: "Do you work with Boca Raton HOAs?",
        a: "Yes. We schedule around community rules and can provide photos and a written summary for the association's file.",
      },
    ],
  },
  {
    slug: "delray-beach-fl",
    name: "Delray Beach",
    featured: true,
    note: "Our founder's home town: historic homes, Atlantic Avenue and the beach.",
    intro:
      "Delray Beach is where our founder, Iam Hedendal, started Florida Honey Bees in 2020. Today Palm Beach Bee Removal brings that same hands-on, live-removal approach to every Delray Beach neighborhood, 24 hours a day.",
    findBees:
      "Delray Beach mixes historic wood-frame cottages in neighborhoods near Old School Square with newer townhomes and the busy shops and restaurants along Atlantic Avenue. Older homes have the soffit gaps, hollow porch columns and wall voids bees love; downtown, colonies find their way into signs, awnings and rooftop equipment. West of I-95, tile roofs and lanai cages take over.",
    local:
      "Iam Hedendal is a lifelong Delray Beach resident and a familiar face at the Delray Beach GreenMarket. Iam has given honeybee talks for the Delray Beach Historical Society, and local media have covered the hive-rescue work.",
    services: [LIVE, RESCUE, WALL, ROOF, COMM, SWARM],
    nearby: ["gulf-stream-fl", "boynton-beach-fl", "highland-beach-fl", "boca-raton-fl"],
    faqs: [
      {
        q: "Is this the same team as Florida Honey Bees?",
        a: "Palm Beach Bee Removal is led by Iam Hedendal, the Delray Beach beekeeper who founded Florida Honey Bees in 2020.",
      },
      {
        q: "Can you remove bees from a downtown business without closing?",
        a: "Usually, yes. We schedule early or late and keep the work area cordoned off so customers are not disturbed.",
      },
    ],
  },
  {
    slug: "lake-worth-beach-fl",
    name: "Lake Worth Beach",
    featured: true,
    note: "Historic bungalows and cottages, a downtown arts district and the beach.",
    intro:
      "Live bee removal in Lake Worth Beach, from the historic cottages of College Park and the downtown arts district to the homes west of Dixie Highway. We answer 24/7.",
    findBees:
      "Lake Worth Beach has one of the county's largest collections of older wood-frame bungalows and cottages. Wood siding, raised floors, open eaves and old window frames give colonies plenty of ways in, and we often find comb under floors and inside clapboard walls. Mature mango, ficus and oak trees also hold swarms and hollow-trunk colonies.",
    local:
      "Older homes need a gentle hand. We open the least we can, cut along original boards where possible and arrange repairs that respect the character of the house.",
    services: [WALL, LIVE, TREE, COMB, SWARM, PROOF],
    nearby: ["lantana-fl", "palm-springs-fl", "atlantis-fl", "lake-clarke-shores-fl"],
    faqs: [
      {
        q: "Can you remove bees from under a raised wooden floor?",
        a: "Yes. Crawl spaces under older Lake Worth Beach homes are a common spot. We remove the colony and comb and screen the opening.",
      },
      {
        q: "My cottage has wood siding. Will you damage it?",
        a: "We lift and re-set boards wherever possible so the repair blends in with the original siding.",
      },
    ],
  },
  {
    slug: "west-palm-beach-fl",
    name: "West Palm Beach",
    featured: true,
    note: "The county seat: downtown towers, historic districts and western suburbs.",
    intro:
      "Bee removal for every part of West Palm Beach: downtown and Clematis Street, the historic neighborhoods along Flagler Drive, and the suburbs out toward the airport and beyond. Open 24/7.",
    findBees:
      "West Palm Beach's historic districts are full of 1920s homes with wood soffits, attic vents and hollow walls that colonies move into. Downtown, we deal with bees in planters, signs, parking structures and rooftop equipment. Further west, newer subdivisions bring tile roofs, lanai cages and utility boxes.",
    local:
      "From single-family homes to office buildings and apartment complexes, West Palm Beach gives us every kind of job. We schedule commercial work around tenants and business hours.",
    services: [LIVE, WALL, COMM, ROOF, EMERG, COMB],
    nearby: ["palm-beach-fl", "riviera-beach-fl", "haverhill-fl", "glen-ridge-fl"],
    faqs: [
      {
        q: "Do you handle bees in commercial buildings downtown?",
        a: "Yes. We work in offices, shops, restaurants and apartment buildings, often before or after business hours.",
      },
      {
        q: "There are bees in my historic home's attic. What now?",
        a: "Keep the attic closed and call us. We remove the colony and comb alive and seal the vent or gap they used.",
      },
    ],
  },
  {
    slug: "wellington-fl",
    name: "Wellington",
    featured: true,
    note: "Equestrian estates, barns, polo fields and family neighborhoods.",
    intro:
      "Live bee removal in Wellington, from family neighborhoods off Forest Hill Boulevard to equestrian estates, barns and show grounds. Bees near horses can't wait, so we answer 24/7.",
    findBees:
      "Wellington's equestrian side brings jobs you don't see elsewhere: colonies in barn walls, tack rooms, hay storage, fence posts and jump standards. Bees and horses are a dangerous mix, so these calls are treated as urgent. In the neighborhoods, we find colonies in tile roofs, soffits, lanai cages and the many mature oaks and palms.",
    local:
      "We work calmly around horses and livestock and coordinate with barn managers so animals can be moved before we start.",
    services: [EMERG, LIVE, TREE, HIVE, ROOF, PROOF],
    nearby: ["royal-palm-beach-fl", "loxahatchee-groves-fl", "greenacres-fl", "westlake-fl"],
    faqs: [
      {
        q: "Can you remove bees from a horse barn?",
        a: "Yes. We ask that horses be moved out of the area first, then remove the colony alive and seal the gap in the barn.",
      },
      {
        q: "Are bees dangerous to horses?",
        a: "They can be. A disturbed colony can sting a horse many times, so treat bees near a barn or paddock as an emergency and call right away.",
      },
    ],
  },
  {
    slug: "royal-palm-beach-fl",
    name: "Royal Palm Beach",
    featured: true,
    note: "Lakeside neighborhoods, parks and family homes in the western suburbs.",
    intro:
      "Bee removal in Royal Palm Beach, from lakefront homes and village parks to the shopping plazas along Southern Boulevard and Okeechobee Boulevard. Call us any time.",
    findBees:
      "Royal Palm Beach is built around lakes and green space, which means water and forage for bees all year. Colonies settle into soffits, tile roofs, block walls and the hollow bases of palms, and swarms often stop in neighborhood oaks and on lanai screens before moving in somewhere.",
    local:
      "We work with homeowners and community associations across Royal Palm Beach, and we can schedule around school runs and weekend activities.",
    services: [SWARM, LIVE, ROOF, TREE, WALL, PROOF],
    nearby: ["wellington-fl", "loxahatchee-groves-fl", "westlake-fl", "haverhill-fl"],
    faqs: [
      {
        q: "There's a swarm on my lanai screen. Will it move in?",
        a: "It may be resting while scouts look for a home. Call us before it chooses your soffit or wall, and we'll collect it alive.",
      },
      {
        q: "Do lakes attract more bees?",
        a: "Bees need water every day, so homes near lakes and canals do see more bee traffic, especially in dry months.",
      },
    ],
  },
  {
    slug: "palm-beach-gardens-fl",
    name: "Palm Beach Gardens",
    featured: true,
    note: "Golf communities, PGA Boulevard and tree-lined neighborhoods.",
    intro:
      "Live bee removal across Palm Beach Gardens, from the golf communities and gated neighborhoods to the shops and offices along PGA Boulevard. Our line is open 24/7.",
    findBees:
      "Palm Beach Gardens is green by design, with mature oaks, pines and palms throughout its neighborhoods and golf courses. Trees, landscape lighting boxes and irrigation valves are common swarm spots, while established colonies end up in tile roofs, soffits and the decorative stucco details on newer homes.",
    local:
      "Many Gardens properties are in managed communities. We coordinate access and timing with the HOA, and keep work tidy around clubhouses, pools and entrances.",
    services: [TREE, ROOF, COMM, LIVE, SWARM, PROOF],
    nearby: ["north-palm-beach-fl", "jupiter-fl", "lake-park-fl", "juno-beach-fl"],
    faqs: [
      {
        q: "Can you remove bees from a golf community common area?",
        a: "Yes. We coordinate with the property manager and work at quiet times so play and residents are not disturbed.",
      },
      {
        q: "Bees are in my irrigation valve box. Is that common?",
        a: "Very. In-ground boxes are dark and sheltered. We remove the colony and comb alive and close the box properly.",
      },
    ],
  },
  {
    slug: "jupiter-fl",
    name: "Jupiter",
    featured: true,
    note: "Waterfront homes on the Loxahatchee River, the lighthouse and the beaches.",
    intro:
      "Bee removal in Jupiter, from riverfront homes along the Loxahatchee to the neighborhoods near the lighthouse and the communities west of I-95. Call 24/7.",
    findBees:
      "Jupiter's mix of waterfront homes, mature native trees and natural areas gives bees plenty to work with. Salt air and storms loosen soffits, screens and flashing on homes near the water, and colonies settle in quickly. Inland, we see swarms in pines and oaks, and established colonies in tile roofs and block walls.",
    local:
      "We serve all of Jupiter, including riverfront estates, beach condos and family neighborhoods, and we treat homes near natural areas with extra care.",
    services: [LIVE, ROOF, TREE, SWARM, PROOF, EMERG],
    nearby: ["tequesta-fl", "jupiter-inlet-colony-fl", "juno-beach-fl", "palm-beach-gardens-fl"],
    faqs: [
      {
        q: "Do coastal homes get more bee problems?",
        a: "Salt air wears down screens, caulk and soffits, which opens up gaps. That is why we often recommend a bee-proofing check for waterfront homes.",
      },
      {
        q: "Can you remove bees from a boat house or dock structure?",
        a: "Yes. Boat houses, dock boxes and storage sheds are common spots, and we remove the colony alive.",
      },
    ],
  },
  {
    slug: "greenacres-fl",
    name: "Greenacres",
    featured: true,
    note: "Established neighborhoods and busy corridors in central Palm Beach County.",
    intro:
      "Bee removal in Greenacres, from established neighborhoods off Jog Road and Lake Worth Road to apartment communities and businesses along Military Trail. We answer 24/7.",
    findBees:
      "Greenacres has many concrete-block homes from the 1970s and '80s, and the gaps around their soffits, vents and utility lines are favourite entry points. We also find colonies in fences, sheds and the old trees that shade so many yards here.",
    local:
      "We work with homeowners, landlords and apartment managers across Greenacres and can quote multiple units or buildings at once.",
    services: [WALL, LIVE, ROOF, COMM, PROOF, SWARM],
    nearby: ["palm-springs-fl", "lake-worth-beach-fl", "wellington-fl", "atlantis-fl"],
    faqs: [
      {
        q: "I rent my home. Who should call you?",
        a: "Either of you can call, but the property owner or manager usually approves the work. We are happy to talk to both.",
      },
      {
        q: "Bees are coming out of a vent on my block home. What do I do?",
        a: "Keep the vent closed from inside if you can, don't spray it, and call us. We'll remove the colony and screen the vent.",
      },
    ],
  },

  // ----- The rest of Palm Beach County -----
  {
    slug: "atlantis-fl",
    name: "Atlantis",
    note: "A small, leafy city of golf-course homes west of Lake Worth Beach.",
    intro:
      "Live bee removal in the City of Atlantis, the quiet golf-course community west of Lake Worth Beach. Call 24/7.",
    findBees:
      "Atlantis is known for its large lots, mature trees and golf-course views. Those big oaks and palms are a magnet for swarms, and colonies regularly settle into soffits, attic vents and the hollow posts of fences and mailboxes.",
    local:
      "We work quietly in Atlantis's residential streets and are careful around lawns and landscaping.",
    services: [TREE, LIVE, ROOF, SWARM, PROOF, WALL],
    nearby: ["lake-worth-beach-fl", "greenacres-fl", "palm-springs-fl", "lantana-fl"],
    faqs: [
      {
        q: "Do you serve Atlantis even though it's so small?",
        a: "Yes. We serve every city and town in Palm Beach County, large or small.",
      },
      {
        q: "There are bees in a big oak in my yard. Can you save the tree?",
        a: "Yes. We remove the bees and comb from the hollow and leave the tree standing.",
      },
    ],
  },
  {
    slug: "belle-glade-fl",
    name: "Belle Glade",
    note: "A farming city near Lake Okeechobee, surrounded by sugarcane and vegetable fields.",
    intro:
      "Bee removal in Belle Glade and the surrounding Glades farmland near Lake Okeechobee. We make the drive west for homes, farms and businesses, 24/7.",
    findBees:
      "Belle Glade sits among some of the most productive farmland in Florida, and wild honey bee colonies thrive in the open country. We find them in farm buildings, sheds, pump houses, hollow trees along canals, and in the walls and roofs of homes in town.",
    local:
      "Farms and agricultural businesses often need bees moved without disrupting work. We plan jobs around harvest and field schedules.",
    services: [LIVE, HIVE, RESCUE, WALL, TREE, EMERG],
    nearby: ["south-bay-fl", "pahokee-fl", "loxahatchee-groves-fl", "wellington-fl"],
    faqs: [
      {
        q: "Do you really come out to the Glades?",
        a: "Yes. Belle Glade is part of Palm Beach County and we serve the whole county.",
      },
      {
        q: "Can you move bees from a farm building?",
        a: "Yes. Barns, pump houses and equipment sheds are common spots, and we remove the colony alive.",
      },
    ],
  },
  {
    slug: "briny-breezes-fl",
    name: "Briny Breezes",
    note: "A tiny oceanfront town of manufactured homes between Boynton Beach and Gulf Stream.",
    intro:
      "Bee removal in Briny Breezes, the small oceanfront community on A1A between Boynton Beach and Gulf Stream, just minutes from our Boynton Beach base.",
    findBees:
      "Briny Breezes is made up of manufactured homes, many with skirting, carports and add-on rooms. The space under the home behind the skirting is a classic colony site, along with gaps where additions meet the original structure.",
    local:
      "Homes here sit close together, so a colony under one home affects the neighbors too. We work carefully and quietly.",
    services: [LIVE, WALL, PROOF, SWARM, COMB, EMERG],
    nearby: ["boynton-beach-fl", "ocean-ridge-fl", "gulf-stream-fl", "delray-beach-fl"],
    faqs: [
      {
        q: "There are bees under my manufactured home. Can you get them out?",
        a: "Yes. We open the skirting, remove the colony and comb alive, and close the skirting so bees can't return.",
      },
      {
        q: "How close are you to Briny Breezes?",
        a: "Very close. We are based in Boynton Beach, just a few minutes away.",
      },
    ],
  },
  {
    slug: "cloud-lake-fl",
    name: "Cloud Lake",
    note: "One of the county's smallest towns, a few quiet streets west of Lake Clarke Shores.",
    intro:
      "Bee removal in the Town of Cloud Lake, one of the smallest towns in Palm Beach County. Small town, same 24/7 service.",
    findBees:
      "Cloud Lake is a handful of residential streets with older single-family homes and big shade trees. Colonies here usually move into soffits, attic vents and the hollow trunks of older trees.",
    local:
      "We are glad to serve the smallest towns in the county; you get the same live removal and sealing as anywhere else.",
    services: [LIVE, ROOF, TREE, WALL, SWARM, PROOF],
    nearby: ["lake-clarke-shores-fl", "glen-ridge-fl", "palm-springs-fl", "west-palm-beach-fl"],
    faqs: [
      {
        q: "Is Cloud Lake in your service area?",
        a: "Yes. We serve every municipality in Palm Beach County, including Cloud Lake.",
      },
      {
        q: "Bees are in my attic vent. Should I block it?",
        a: "Not while the bees are inside. Blocking it can push bees into the house. Call us to remove the colony first.",
      },
    ],
  },
  {
    slug: "glen-ridge-fl",
    name: "Glen Ridge",
    note: "A tiny residential town beside Palm Beach International Airport.",
    intro:
      "Live bee removal in the Town of Glen Ridge, the small residential pocket beside Palm Beach International Airport. Open 24/7.",
    findBees:
      "Glen Ridge's homes are mostly older single-family houses with mature yards. Colonies settle into roof eaves, wooden sheds, fences and old trees.",
    local:
      "We serve Glen Ridge's few streets with the same care and follow-through as any larger city.",
    services: [LIVE, ROOF, TREE, SWARM, WALL, PROOF],
    nearby: ["cloud-lake-fl", "west-palm-beach-fl", "lake-clarke-shores-fl", "haverhill-fl"],
    faqs: [
      {
        q: "Do you serve Glen Ridge?",
        a: "Yes, Glen Ridge is part of our Palm Beach County service area.",
      },
      {
        q: "There are bees in my shed. Can you remove them?",
        a: "Yes. Sheds are a common spot. We remove the colony and comb alive and close the gap.",
      },
    ],
  },
  {
    slug: "golf-fl",
    name: "Golf",
    note: "The Village of Golf: a private golf-club community west of Boynton Beach.",
    intro:
      "Bee removal in the Village of Golf, the private golf-club community just west of Boynton Beach and close to our home base.",
    findBees:
      "The Village of Golf is wooded, green and quiet, with large homes set among mature trees. Colonies find their way into tile roofs, soffits, chimneys and the hollows of old trees along the fairways.",
    local:
      "We coordinate access through the village gate and keep work discreet and tidy.",
    services: [TREE, ROOF, LIVE, PROOF, SWARM, COMB],
    nearby: ["boynton-beach-fl", "delray-beach-fl", "gulf-stream-fl", "hypoluxo-fl"],
    faqs: [
      {
        q: "Can you get through the Village of Golf gate?",
        a: "Yes. Let us know when you book and we'll arrange gate access with you.",
      },
      {
        q: "Bees are coming out of my chimney. What should I do?",
        a: "Keep the damper closed and call us. We remove the colony from the chimney chase alive and screen the cap.",
      },
    ],
  },
  {
    slug: "gulf-stream-fl",
    name: "Gulf Stream",
    note: "A small oceanfront town of Mizner-era estates between Delray Beach and Boynton Beach.",
    intro:
      "Discreet bee removal in the Town of Gulf Stream, the oceanfront town between Delray Beach and Boynton Beach. Call 24/7.",
    findBees:
      "Gulf Stream's estates feature Mizner-style architecture: tile roofs, ornate stucco detail, loggias and courtyards, all surrounded by mature landscaping. Bees settle into the hollow spaces behind decorative features and under tile, and swarms rest in the dense hedges and sea grapes.",
    local:
      "We work carefully around fine finishes and landscaping, and coordinate with property managers and staff.",
    services: [ROOF, LIVE, COMB, TREE, PROOF, EMERG],
    nearby: ["delray-beach-fl", "briny-breezes-fl", "ocean-ridge-fl", "boynton-beach-fl"],
    faqs: [
      {
        q: "Will the repair match my home's finish?",
        a: "We cut along clean lines and arrange repairs that match the original stucco, tile and paint.",
      },
      {
        q: "Can you work with my property manager?",
        a: "Yes. We are happy to deal with your property manager or staff directly.",
      },
    ],
  },
  {
    slug: "haverhill-fl",
    name: "Haverhill",
    note: "A small town of larger lots between West Palm Beach and Royal Palm Beach.",
    intro:
      "Live bee removal in the Town of Haverhill, the small community of larger lots between West Palm Beach and Royal Palm Beach. Call any time.",
    findBees:
      "Haverhill's bigger lots mean more trees, sheds, fences and outbuildings, and that means more places for bees. We find colonies in tree hollows, wooden sheds, block walls and the eaves of older homes.",
    local:
      "We work around yards, gardens and animals, and can check outbuildings while we're there.",
    services: [TREE, LIVE, WALL, SWARM, PROOF, HIVE],
    nearby: ["west-palm-beach-fl", "royal-palm-beach-fl", "glen-ridge-fl", "greenacres-fl"],
    faqs: [
      {
        q: "Can you check my shed and garage while you're out?",
        a: "Yes. Tell us when you book and we'll look at outbuildings too.",
      },
      {
        q: "Do you serve Haverhill?",
        a: "Yes. Haverhill is part of our Palm Beach County service area.",
      },
    ],
  },
  {
    slug: "highland-beach-fl",
    name: "Highland Beach",
    note: "A barrier-island town of oceanfront condos between Boca Raton and Delray Beach.",
    intro:
      "Bee removal in Highland Beach, the barrier-island town of oceanfront condos and homes between Boca Raton and Delray Beach. Open 24/7.",
    findBees:
      "Highland Beach is mostly condominium buildings and oceanfront homes. On condos, colonies find their way into balcony soffits, rooftop equipment enclosures, parking-garage ceilings and planters. On homes, salt air wears down seals and screens, and colonies move into tile roofs and soffits.",
    local:
      "We work with condo boards and building managers, and plan jobs around residents and building rules.",
    services: [COMM, ROOF, LIVE, PROOF, EMERG, COMB],
    nearby: ["boca-raton-fl", "delray-beach-fl", "gulf-stream-fl", "boynton-beach-fl"],
    faqs: [
      {
        q: "Bees are on my condo balcony. Who should call?",
        a: "You can call us directly, and we'll coordinate with your building manager for access to common areas.",
      },
      {
        q: "Can you work on a high-rise?",
        a: "We work on balconies, roofs and common areas, and plan any high access with the building first.",
      },
    ],
  },
  {
    slug: "hypoluxo-fl",
    name: "Hypoluxo",
    note: "A small Intracoastal town between Lantana and Boynton Beach.",
    intro:
      "Live bee removal in the Town of Hypoluxo, on the Intracoastal between Lantana and Boynton Beach, just minutes from our base.",
    findBees:
      "Hypoluxo's waterfront homes and condos get the full force of salt air, which loosens screens, caulk and soffit panels. Colonies move into those gaps, and swarms rest in the mangroves, sea grapes and palms along the water.",
    local:
      "We are close by in Boynton Beach, which makes Hypoluxo one of the easiest towns for us to reach.",
    services: [LIVE, ROOF, PROOF, SWARM, TREE, COMM],
    nearby: ["lantana-fl", "boynton-beach-fl", "manalapan-fl", "ocean-ridge-fl"],
    faqs: [
      {
        q: "Why do waterfront homes get bees so often?",
        a: "Salt air ages screens and seals faster, and those small gaps are what scout bees look for.",
      },
      {
        q: "Can you help my condo association?",
        a: "Yes. We work with associations and can inspect common areas and multiple buildings.",
      },
    ],
  },
  {
    slug: "juno-beach-fl",
    name: "Juno Beach",
    note: "A coastal town of condos, homes and protected sea-turtle beaches.",
    intro:
      "Bee removal in Juno Beach, the coastal town known for its beaches and dunes, from oceanfront condos to the homes along US-1. Call 24/7.",
    findBees:
      "Juno Beach's coastal hammock and dune plants give bees good forage close to homes. Colonies settle in condo soffits, balcony ceilings, tile roofs and storage areas, and swarms rest in sea grapes and palms near the beach.",
    local:
      "Juno Beach has protected coastal habitat, so we use live removal only and keep work tidy and contained.",
    services: [LIVE, COMM, ROOF, SWARM, PROOF, RESCUE],
    nearby: ["jupiter-fl", "north-palm-beach-fl", "palm-beach-gardens-fl", "tequesta-fl"],
    faqs: [
      {
        q: "Do you ever use pesticides near the beach?",
        a: "No. Our approach is live removal. The colony is relocated, not sprayed.",
      },
      {
        q: "Can you remove bees from a condo building?",
        a: "Yes. We coordinate with the building manager and work around residents.",
      },
    ],
  },
  {
    slug: "jupiter-inlet-colony-fl",
    name: "Jupiter Inlet Colony",
    note: "A small, gated oceanfront town at the Jupiter Inlet.",
    intro:
      "Live bee removal in Jupiter Inlet Colony, the small oceanfront town at the Jupiter Inlet. We serve every home in town, 24/7.",
    findBees:
      "Homes in Jupiter Inlet Colony sit between the ocean and the inlet, with salt air, wind and storms constantly testing roofs and seals. Colonies settle under tile, behind soffits and in pool equipment enclosures, and swarms rest in the lush coastal landscaping.",
    local:
      "We coordinate access with you and keep the job quiet and clean.",
    services: [ROOF, LIVE, PROOF, SWARM, COMB, EMERG],
    nearby: ["jupiter-fl", "tequesta-fl", "juno-beach-fl", "palm-beach-gardens-fl"],
    faqs: [
      {
        q: "Do you serve Jupiter Inlet Colony?",
        a: "Yes. It is one of the 39 municipalities we cover in Palm Beach County.",
      },
      {
        q: "Bees are in my pool equipment enclosure. Is that safe to touch?",
        a: "No. Leave it closed and call us. We'll remove the colony and seal the enclosure.",
      },
    ],
  },
  {
    slug: "lake-clarke-shores-fl",
    name: "Lake Clarke Shores",
    note: "A residential town on the chain of lakes south of West Palm Beach.",
    intro:
      "Bee removal in Lake Clarke Shores, the residential town on the chain of lakes south of West Palm Beach. Call any time.",
    findBees:
      "Lake Clarke Shores is built around water, with lakefront homes, docks and mature trees. Bees come to the lake to drink, and colonies settle in eaves, docks, boat lifts, sheds and hollow trees close to the shore.",
    local:
      "Lakefront jobs often involve docks and boathouses. We remove colonies there alive and close up the spot.",
    services: [LIVE, TREE, ROOF, SWARM, PROOF, WALL],
    nearby: ["cloud-lake-fl", "palm-springs-fl", "lake-worth-beach-fl", "glen-ridge-fl"],
    faqs: [
      {
        q: "Can you remove bees from a dock or boat lift?",
        a: "Yes. Docks, boat lifts and dock boxes are common spots, and we remove the colony alive.",
      },
      {
        q: "Why are there so many bees by the lake?",
        a: "Bees need water every day. Lakes and canals draw them in, especially in the dry season.",
      },
    ],
  },
  {
    slug: "lake-park-fl",
    name: "Lake Park",
    note: "A historic small town north of Riviera Beach, with a marina on the Intracoastal.",
    intro:
      "Live bee removal in the Town of Lake Park, the historic small town on the Intracoastal north of Riviera Beach. Open 24/7.",
    findBees:
      "Lake Park has many older homes, small businesses and marina buildings. Bees settle in older soffits and walls, shop signs and storage buildings, and swarms often rest in the town's mature trees.",
    local:
      "We work with homeowners and small businesses alike, and schedule commercial jobs around opening hours.",
    services: [LIVE, WALL, COMM, ROOF, SWARM, COMB],
    nearby: ["riviera-beach-fl", "north-palm-beach-fl", "mangonia-park-fl", "palm-beach-gardens-fl"],
    faqs: [
      {
        q: "Bees are in the sign over my shop. Can you remove them?",
        a: "Yes. Signs and awnings are common spots. We work before or after business hours.",
      },
      {
        q: "Do you serve Lake Park?",
        a: "Yes, Lake Park is part of our Palm Beach County service area.",
      },
    ],
  },
  {
    slug: "lantana-fl",
    name: "Lantana",
    note: "A small coastal town on the Intracoastal between Lake Worth Beach and Hypoluxo.",
    intro:
      "Bee removal in the Town of Lantana, from older neighborhoods near the Intracoastal to the homes west of I-95. Our line is open 24/7.",
    findBees:
      "Lantana's older homes, many with wood soffits and open eaves, are a favourite with bees. We also see colonies in fences, sheds and the large trees in older neighborhoods, and in condos and businesses closer to the water.",
    local:
      "Lantana is just up the road from our Boynton Beach base, so we can usually get there quickly.",
    services: [LIVE, ROOF, WALL, TREE, SWARM, PROOF],
    nearby: ["hypoluxo-fl", "lake-worth-beach-fl", "manalapan-fl", "south-palm-beach-fl"],
    faqs: [
      {
        q: "There are bees in the eaves of my older home. Is that common?",
        a: "Very common. Older open eaves and wood soffits have gaps bees use. We remove them and seal the gap.",
      },
      {
        q: "How far is Lantana from you?",
        a: "Close. We are based in Boynton Beach, just south of Lantana.",
      },
    ],
  },
  {
    slug: "loxahatchee-groves-fl",
    name: "Loxahatchee Groves",
    note: "A rural town of nurseries, farms and horse properties.",
    intro:
      "Bee removal in Loxahatchee Groves, the rural town of nurseries, farms and horse properties west of Royal Palm Beach. Call 24/7.",
    findBees:
      "Open land, nurseries and farms make Loxahatchee Groves great bee country. We find wild colonies in barns, sheds, hay storage, hollow trees, old equipment and the walls of homes on large lots.",
    local:
      "We work around animals, crops and nursery stock, and plan the job with you before we start.",
    services: [LIVE, HIVE, TREE, RESCUE, EMERG, WALL],
    nearby: ["royal-palm-beach-fl", "wellington-fl", "westlake-fl", "belle-glade-fl"],
    faqs: [
      {
        q: "Can you take bees out of old farm equipment?",
        a: "Yes. Unused equipment and containers are common spots. We remove the colony alive.",
      },
      {
        q: "Bees are near my animals. Is it an emergency?",
        a: "If animals can't be moved away from the bees, treat it as an emergency and call right away.",
      },
    ],
  },
  {
    slug: "manalapan-fl",
    name: "Manalapan",
    note: "A barrier-island town of ocean-to-lake estates south of Palm Beach.",
    intro:
      "Discreet bee removal in the Town of Manalapan, the barrier-island town of ocean-to-lake estates. Call 24/7.",
    findBees:
      "Manalapan's large estates have extensive tile roofs, decorative stucco, boathouses, cabanas and lush landscaping. Colonies settle behind architectural details and under tile, and swarms rest in the hedges and palms along the property lines.",
    local:
      "We coordinate with estate managers and staff, and handle the job quietly and tidily.",
    services: [ROOF, LIVE, COMM, COMB, PROOF, TREE],
    nearby: ["south-palm-beach-fl", "hypoluxo-fl", "lantana-fl", "ocean-ridge-fl"],
    faqs: [
      {
        q: "Can you work with our estate manager?",
        a: "Yes. We're happy to coordinate directly with managers and staff.",
      },
      {
        q: "Bees are in our boathouse. Can you remove them?",
        a: "Yes. Boathouses and cabanas are common spots, and we remove the colony alive.",
      },
    ],
  },
  {
    slug: "mangonia-park-fl",
    name: "Mangonia Park",
    note: "A small town north of West Palm Beach with homes and light industry.",
    intro:
      "Bee removal in the Town of Mangonia Park, north of West Palm Beach, for homes and businesses alike. We answer 24/7.",
    findBees:
      "Mangonia Park mixes residential streets with warehouses and light industry. On homes, colonies settle in soffits, walls and trees; on commercial sites, we find them in stored pallets, containers, equipment and building walls.",
    local:
      "We schedule commercial jobs around shifts and deliveries so work can keep going.",
    services: [COMM, LIVE, WALL, HIVE, EMERG, PROOF],
    nearby: ["riviera-beach-fl", "west-palm-beach-fl", "lake-park-fl", "haverhill-fl"],
    faqs: [
      {
        q: "Bees are in pallets at our warehouse. Can you help?",
        a: "Yes. We remove colonies from pallets, containers and equipment alive and keep the area safe while we work.",
      },
      {
        q: "Do you serve Mangonia Park?",
        a: "Yes, Mangonia Park is part of our Palm Beach County service area.",
      },
    ],
  },
  {
    slug: "north-palm-beach-fl",
    name: "North Palm Beach",
    note: "A waterfront village of canal homes, parks and marinas.",
    intro:
      "Live bee removal in the Village of North Palm Beach, from canal-front homes to the parks and marinas along the Intracoastal. Open 24/7.",
    findBees:
      "North Palm Beach is full of canal-front homes with docks, seawalls and mature landscaping. Salt air ages soffits and screens, and colonies move into the gaps. Swarms often rest in the village's many oaks and palms.",
    local:
      "We know waterfront homes well, including docks, boathouses and pool cages.",
    services: [LIVE, ROOF, SWARM, PROOF, TREE, COMB],
    nearby: ["lake-park-fl", "palm-beach-gardens-fl", "juno-beach-fl", "palm-beach-shores-fl"],
    faqs: [
      {
        q: "Bees are in my pool cage gutter. What should I do?",
        a: "Leave them alone and call us. We remove the colony and comb alive and clean the gutter channel.",
      },
      {
        q: "Do you serve North Palm Beach?",
        a: "Yes, the whole village is part of our service area.",
      },
    ],
  },
  {
    slug: "ocean-ridge-fl",
    name: "Ocean Ridge",
    note: "A barrier-island town of oceanfront homes just east of Boynton Beach.",
    intro:
      "Bee removal in the Town of Ocean Ridge, the barrier-island town just across the Intracoastal from our Boynton Beach base. Call 24/7.",
    findBees:
      "Ocean Ridge homes face constant salt air and wind, which wear down tile roofs, soffits and screens. Colonies move into those gaps, and swarms rest in the sea grapes and coastal hammock that line the town.",
    local:
      "We are just across the bridge in Boynton Beach, so Ocean Ridge is one of our closest towns.",
    services: [ROOF, LIVE, PROOF, SWARM, TREE, COMB],
    nearby: ["boynton-beach-fl", "briny-breezes-fl", "manalapan-fl", "gulf-stream-fl"],
    faqs: [
      {
        q: "How quickly can you reach Ocean Ridge?",
        a: "We're based just across the Intracoastal in Boynton Beach, so Ocean Ridge is very close to us.",
      },
      {
        q: "Do sea grapes attract swarms?",
        a: "Dense coastal hedges like sea grapes are common resting spots for swarms. If one is there, call before it moves into your home.",
      },
    ],
  },
  {
    slug: "pahokee-fl",
    name: "Pahokee",
    note: "A Glades city on the shore of Lake Okeechobee.",
    intro:
      "Bee removal in Pahokee, on the eastern shore of Lake Okeechobee. We make the trip to the Glades for homes, farms and businesses, 24/7.",
    findBees:
      "Pahokee is surrounded by farmland and open country, so wild colonies are common. We find them in farm buildings, homes, sheds, old trees and around the lakefront.",
    local:
      "We plan Glades visits carefully so we arrive with everything needed to finish the job in one trip.",
    services: [LIVE, HIVE, RESCUE, TREE, WALL, EMERG],
    nearby: ["belle-glade-fl", "south-bay-fl", "loxahatchee-groves-fl", "westlake-fl"],
    faqs: [
      {
        q: "Do you serve Pahokee?",
        a: "Yes. Pahokee is part of Palm Beach County and part of our service area.",
      },
      {
        q: "Can you remove a very large wild colony?",
        a: "Yes. Large, long-established colonies take longer and involve more comb, but we remove them alive.",
      },
    ],
  },
  {
    slug: "palm-beach-fl",
    name: "Palm Beach",
    note: "The island town of historic estates, Worth Avenue and lush landscaping.",
    intro:
      "Discreet, careful bee removal on the island of Palm Beach, from historic estates to the shops and clubs along Worth Avenue. Our line is open 24/7.",
    findBees:
      "Palm Beach's historic homes have ornate stucco, tile roofs, loggias, chimneys and courtyards, and the island's famous hedges and mature trees give swarms plenty of resting places. We find colonies behind decorative details, under tile and inside garden walls.",
    local:
      "We work with estate managers, staff and clubs, and take extra care with historic materials and finishes.",
    services: [ROOF, LIVE, COMM, COMB, TREE, PROOF],
    nearby: ["west-palm-beach-fl", "south-palm-beach-fl", "manalapan-fl", "palm-beach-shores-fl"],
    faqs: [
      {
        q: "Can you work on a historic property?",
        a: "Yes. We open as little as possible and arrange repairs that respect the original materials.",
      },
      {
        q: "Bees are in a hedge on our property. Is it a swarm?",
        a: "Possibly. Send us a photo; a hanging cluster is usually a swarm that can be collected quickly.",
      },
    ],
  },
  {
    slug: "palm-beach-shores-fl",
    name: "Palm Beach Shores",
    note: "A small oceanfront town at the southern tip of Singer Island.",
    intro:
      "Bee removal in the Town of Palm Beach Shores, at the southern tip of Singer Island by the Palm Beach Inlet. Call 24/7.",
    findBees:
      "Palm Beach Shores is a small town of homes, condos and resorts surrounded by water. Salt air wears down seals, and colonies move into soffits, balcony ceilings and equipment rooms. Swarms rest in the palms and coastal landscaping.",
    local:
      "We work with homeowners, condo associations and resort managers.",
    services: [COMM, LIVE, ROOF, PROOF, SWARM, COMB],
    nearby: ["riviera-beach-fl", "north-palm-beach-fl", "palm-beach-fl", "lake-park-fl"],
    faqs: [
      {
        q: "Can you work at a resort without disturbing guests?",
        a: "Yes. We schedule around guests and keep the area cordoned off while we work.",
      },
      {
        q: "Do you serve Palm Beach Shores?",
        a: "Yes, it is part of our Palm Beach County service area.",
      },
    ],
  },
  {
    slug: "palm-springs-fl",
    name: "Palm Springs",
    note: "A busy central village of homes and apartments west of Lake Worth Beach.",
    intro:
      "Live bee removal in the Village of Palm Springs, from established neighborhoods to apartment communities along Lake Worth Road and Congress Avenue. Call any time.",
    findBees:
      "Palm Springs has many older block homes and apartment buildings. Colonies settle into soffits, block walls, attic vents and the trees between buildings. Canals throughout the village give bees water all year.",
    local:
      "We work with homeowners, landlords and apartment managers, and can quote several units at once.",
    services: [WALL, LIVE, COMM, ROOF, PROOF, SWARM],
    nearby: ["lake-worth-beach-fl", "greenacres-fl", "lake-clarke-shores-fl", "atlantis-fl"],
    faqs: [
      {
        q: "Bees are in my apartment building. Who calls you?",
        a: "Tell your property manager, or call us and we'll coordinate with them.",
      },
      {
        q: "Do you serve Palm Springs?",
        a: "Yes, the whole village is part of our service area.",
      },
    ],
  },
  {
    slug: "riviera-beach-fl",
    name: "Riviera Beach",
    note: "A port and marina city that includes Singer Island's beaches and condos.",
    intro:
      "Bee removal in Riviera Beach, from neighborhoods on the mainland to the condos and homes on Singer Island and the businesses near the port and marina. Open 24/7.",
    findBees:
      "Riviera Beach is a city of contrasts: older mainland homes with soffit and wall gaps, oceanfront towers on Singer Island, and marine and industrial businesses. We find colonies in homes, condo balconies, boat storage, warehouses and the city's many trees.",
    local:
      "From single homes to condo towers and marine businesses, we handle every kind of property in Riviera Beach.",
    services: [LIVE, COMM, WALL, ROOF, EMERG, SWARM],
    nearby: ["palm-beach-shores-fl", "lake-park-fl", "mangonia-park-fl", "west-palm-beach-fl"],
    faqs: [
      {
        q: "Do you serve Singer Island?",
        a: "Yes. Singer Island's Riviera Beach section and Palm Beach Shores are both in our service area.",
      },
      {
        q: "Can you remove bees from boat storage?",
        a: "Yes. Boat covers, storage racks and marine buildings are common spots, and we remove the colony alive.",
      },
    ],
  },
  {
    slug: "south-bay-fl",
    name: "South Bay",
    note: "A Glades city on the southern shore of Lake Okeechobee.",
    intro:
      "Bee removal in South Bay, on the southern shore of Lake Okeechobee. We serve the Glades with the same live removal as the coast, 24/7.",
    findBees:
      "South Bay is surrounded by farmland, and wild colonies are common in the open country around it. We find them in homes, farm buildings, sheds, old trees and around the lakefront.",
    local:
      "We plan the trip to South Bay so we arrive ready to finish the job in one visit.",
    services: [LIVE, HIVE, RESCUE, TREE, WALL, EMERG],
    nearby: ["belle-glade-fl", "pahokee-fl", "loxahatchee-groves-fl", "westlake-fl"],
    faqs: [
      {
        q: "Do you serve South Bay?",
        a: "Yes. South Bay is in Palm Beach County and part of our service area.",
      },
      {
        q: "Bees are in a farm building. Can you help?",
        a: "Yes. We remove colonies from farm buildings alive and seal the gap.",
      },
    ],
  },
  {
    slug: "south-palm-beach-fl",
    name: "South Palm Beach",
    note: "A small barrier-island town of oceanfront condos south of Palm Beach.",
    intro:
      "Bee removal in the Town of South Palm Beach, the small barrier-island town of oceanfront condominiums. Call 24/7.",
    findBees:
      "South Palm Beach is mostly condo buildings between the ocean and the Intracoastal. Colonies settle in balcony soffits, rooftop equipment enclosures, parking areas and planters, and swarms rest in the coastal landscaping.",
    local:
      "We work with condo boards and managers, and plan access to common areas with them.",
    services: [COMM, LIVE, ROOF, PROOF, SWARM, COMB],
    nearby: ["manalapan-fl", "lantana-fl", "palm-beach-fl", "hypoluxo-fl"],
    faqs: [
      {
        q: "Bees are under my condo balcony. Can you help?",
        a: "Yes. Call us, and we'll coordinate with your building for access.",
      },
      {
        q: "Do you serve South Palm Beach?",
        a: "Yes, it is part of our Palm Beach County service area.",
      },
    ],
  },
  {
    slug: "tequesta-fl",
    name: "Tequesta",
    note: "The county's northernmost village, on the Loxahatchee River.",
    intro:
      "Live bee removal in the Village of Tequesta, Palm Beach County's northernmost village, from riverfront homes to wooded neighborhoods. Open 24/7.",
    findBees:
      "Tequesta's wooded lots, river frontage and mature pines and oaks make it prime bee country. Swarms rest in the trees, and colonies settle in soffits, tile roofs, sheds and docks.",
    local:
      "We serve all of Tequesta, including riverfront homes and the neighborhoods off Tequesta Drive.",
    services: [TREE, LIVE, ROOF, SWARM, PROOF, WALL],
    nearby: ["jupiter-fl", "jupiter-inlet-colony-fl", "juno-beach-fl", "palm-beach-gardens-fl"],
    faqs: [
      {
        q: "There are bees in a pine tree in my yard. What now?",
        a: "Send a photo. A cluster on a branch is likely a swarm; bees going into the trunk mean an established colony. We handle both alive.",
      },
      {
        q: "Do you serve Tequesta?",
        a: "Yes, the whole village is part of our service area.",
      },
    ],
  },
  {
    slug: "westlake-fl",
    name: "Westlake",
    note: "Palm Beach County's newest city: a growing master-planned community.",
    intro:
      "Bee removal in Westlake, Palm Beach County's newest city, from brand-new homes to parks and community spaces. Call 24/7.",
    findBees:
      "New homes have fewer gaps, but bees still find ways in: through meter and irrigation boxes, soffit vents, pool equipment and gaps left during construction. With open land nearby, swarms are common in spring.",
    local:
      "New construction is a great time to bee-proof. We can seal vents and gaps before a colony ever moves in.",
    services: [SWARM, PROOF, LIVE, ROOF, TREE, EMERG],
    nearby: ["loxahatchee-groves-fl", "royal-palm-beach-fl", "wellington-fl", "belle-glade-fl"],
    faqs: [
      {
        q: "My home is brand new. Why do I have bees?",
        a: "Even new homes have meter boxes, irrigation valves and vents bees can use. A quick bee-proofing visit closes them off.",
      },
      {
        q: "Do you serve Westlake?",
        a: "Yes. Westlake is part of our Palm Beach County service area.",
      },
    ],
  },
];

export const getArea = (slug: string) => AREAS.find((a) => a.slug === slug);

/** The client's 10 named cities, in the client's order. */
export const FEATURED_AREAS = AREAS.filter((a) => a.featured);

/** All areas, alphabetical (for lists). */
export const AREAS_AZ = [...AREAS].sort((a, b) => a.name.localeCompare(b.name));
