import { IMAGES, type Photo } from "./images";

export interface Faq {
  q: string;
  a: string;
}

export interface Step {
  title: string;
  text: string;
}

export interface Service {
  slug: string;
  name: string;
  /** Emoji icon, as in the template's service cards. */
  icon: string;
  /** Service card text. */
  card: string;
  metaDescription: string;
  /** Page hero intro line. */
  intro: string;
  /** First paragraph of the page body. */
  lede: string;
  includes: string[];
  steps: Step[];
  priceFactors: string[];
  /** "After the bees are gone" paragraph. */
  after: string;
  photos: [Photo, Photo];
  photoCaptions: [string, string];
  faqs: Faq[];
}

export const SERVICES: Service[] = [
  {
    slug: "live-bee-removal",
    name: "Live Bee Removal",
    icon: "🐝",
    card: "Honey bees taken out of walls, roofs, trees and structures alive, then moved to managed hives. No spraying, ever.",
    metaDescription:
      "Live bee removal anywhere in Palm Beach County. The colony and comb come out alive, the bees are relocated and the entry is sealed. Call 24/7: 561-572-6202.",
    intro:
      "Live honey bee removal for homes and businesses across Palm Beach County. The whole colony comes out alive, the comb comes out with it, and the entry gets sealed. Open 24/7.",
    lede:
      "Spraying a hive kills the bees you can see and leaves the problem inside the structure: pounds of comb, honey and dead brood that melt, ferment and pull in the next swarm. Live removal works the other way round. We find the colony, open only what we need to reach it, take out the bees and every piece of comb, and move the colony to a managed hive where it can keep pollinating South Florida.",
    includes: [
      "Pinpointing where the colony sits before anything is opened",
      "Removing the bees alive, with the queen, at low vacuum pressure",
      "Taking out all brood comb, honey comb and wax",
      "Moving the colony to a managed hive",
      "Cleaning the cavity and sealing the entry point",
    ],
    steps: [
      { title: "Confirm and locate", text: "We confirm they are honey bees, not wasps, and map where the nest sits behind the surface." },
      { title: "Open the smallest access", text: "Only the panel, tile or section of drywall that reaches the colony is opened." },
      { title: "Remove the colony alive", text: "Bees are collected gently and brood comb is banded into frames so the colony keeps its young." },
      { title: "Clear every piece of comb", text: "Honey and wax come out completely, and the cavity is scraped and cleaned." },
      { title: "Seal and advise", text: "The entry is closed and screened, and we tell you exactly what repair, if any, is still needed." },
    ],
    priceFactors: [
      "Where the colony is: ground level, second story or roof line",
      "What has to be opened: soffit panel, stucco, drywall, tile or block",
      "How long the bees have been there, which decides how much comb there is",
      "Whether repair and paint are part of the job",
      "Emergency, after-hours call-outs",
    ],
    after:
      "Once the colony is out, the scent of the old nest stays behind. That is why we scrape out the wax, clean the cavity and close the entry rather than just pulling the bees. If the opening needs patching, stucco or paint, we arrange it as part of the job, so you are not left with a hole in the wall.",
    photos: [IMAGES.frameOfBees, IMAGES.beekeeperTending],
    photoCaptions: [
      "Brood comb is kept with the colony so it can recover after the move.",
      "Relocated colonies are settled into managed hive boxes.",
    ],
    faqs: [
      {
        q: "Is live bee removal more expensive than spraying?",
        a: "Up front it can cost more, because the comb has to come out. Over time it is usually cheaper: a sprayed hive left in a wall melts, stains and attracts new swarms, and that repair bill is far larger than doing it properly once.",
      },
      {
        q: "Will the bees survive the move?",
        a: "That is the whole point of a live removal. We keep the queen and the brood with the colony and move them to a managed hive, which gives the colony the best chance of settling in.",
      },
      {
        q: "Do I need to be home during the removal?",
        a: "Not always. For a tree or an outside wall we only need access to the area. For roof or interior work we will agree a time with you so we can get in safely.",
      },
      {
        q: "How long does a live removal take?",
        a: "A small, easy-to-reach colony can be done in an hour or two. A large colony inside a wall or roof can take most of a day, especially when the comb runs a long way.",
      },
    ],
  },
  {
    slug: "bee-rescue-relocation",
    name: "Bee Rescue & Relocation",
    icon: "🌻",
    card: "We rescue honey bee colonies instead of destroying them and give them a new home in managed hives.",
    metaDescription:
      "Honey bee rescue and relocation in Palm Beach County. Colonies are saved, not exterminated, and moved to managed hives. 24/7 line: 561-572-6202.",
    intro:
      "Honey bees are worth saving. We rescue unwanted colonies from homes and businesses across Palm Beach County and relocate them to managed hives instead of killing them.",
    lede:
      "Every honey bee colony is tens of thousands of pollinators. Bee rescue treats the colony as something to keep, not something to kill. The bees, the queen and the brood are collected together, kept calm during transport and settled into a hive where a beekeeper looks after them. Your property gets its space back, and the bees get a second chance.",
    includes: [
      "Collecting the queen, workers and brood together",
      "Transport in ventilated hive boxes",
      "Settling the colony into a managed hive",
      "Advice on keeping bees from moving back in",
    ],
    steps: [
      { title: "Assess the colony", text: "We check its size, where it is and whether it is a passing swarm or an established nest." },
      { title: "Plan the rescue", text: "Swarms are boxed whole; established nests need the comb cut out and banded into frames." },
      { title: "Collect the bees", text: "The queen is found or caged and the workers follow her into the box." },
      { title: "Move at dusk", text: "We wait for foragers to return so as few bees as possible are left behind." },
      { title: "Rehome", text: "The colony is settled into a managed hive and checked as it builds up." },
    ],
    priceFactors: [
      "Whether it is a loose swarm or an established colony with comb",
      "Height and access",
      "Whether walls, soffits or tiles have to be opened",
      "Clean-up and sealing afterwards",
    ],
    after:
      "Rescue does not end when the box is closed. The place the bees lived in still smells like a home to the next swarm, so we clean and seal the spot and suggest simple changes, such as screening vents or capping hollow posts, to keep it bee-free.",
    photos: [IMAGES.beekeeperBoxes, IMAGES.hiveInField],
    photoCaptions: [
      "Rescued colonies go into hive boxes where a beekeeper can care for them.",
      "Managed hives give relocated colonies a safe place to rebuild.",
    ],
    faqs: [
      {
        q: "What happens to the bees after you take them?",
        a: "They are moved to a managed hive, where a beekeeper checks on them and helps the colony get established. They are not destroyed.",
      },
      {
        q: "Can every colony be rescued?",
        a: "We remove every colony alive. A few colonies are very defensive or in poor health; we still take them out alive and handle them with extra care.",
      },
      {
        q: "Why not just let the bees leave on their own?",
        a: "A swarm resting on a branch usually moves on within a day or two. A colony that has started building comb inside a wall or roof will not leave; it will keep growing.",
      },
    ],
  },
  {
    slug: "emergency-bee-removal",
    name: "Emergency Bee Removal",
    icon: "🚨",
    card: "Bees stinging near children, pets, customers or a doorway? Our line is answered 24 hours a day, 365 days a year.",
    metaDescription:
      "24/7 emergency bee removal in Palm Beach County. Aggressive bees, stinging, swarms at doors or schools: call 561-572-6202 day or night.",
    intro:
      "Bees stinging, swarming a doorway or moving into a busy area can't wait until Monday. Our phone is answered 24 hours a day, every day of the year, across Palm Beach County.",
    lede:
      "Most bee calls can be booked for a convenient time. Some can't: a colony that is stinging, a swarm landing at a school entrance, bees pouring out of a wall into a bedroom, or someone with an allergy in the house. Those calls are handled straight away, day or night, weekends and holidays included.",
    includes: [
      "A live answer 24 hours a day, 7 days a week, 365 days a year",
      "Safety instructions on the phone while help is on the way",
      "Priority dispatch for stinging, allergies, schools and businesses",
      "Live removal, even in an emergency",
    ],
    steps: [
      { title: "Call, don't email", text: "Call 561-572-6202. Tell us where the bees are and whether anyone has been stung." },
      { title: "Stay safe now", text: "Move people and pets indoors, close windows and doors, and keep everyone away from the bees." },
      { title: "We dispatch", text: "Stinging and allergy calls go to the top of the list." },
      { title: "Make the area safe", text: "The first job is to calm and contain the bees so the area can be used again." },
      { title: "Finish properly", text: "Then the colony and comb are removed alive and the entry sealed, the same as any other job." },
    ],
    priceFactors: [
      "Time of the call: night, weekend and holiday call-outs cost more",
      "Where the bees are and how hard they are to reach",
      "Whether it is a swarm or an established colony",
      "Follow-up comb removal and repair",
    ],
    after:
      "An emergency visit makes the area safe first. If the bees have a nest inside a structure, we come back or carry on to remove the colony and comb properly, so you are not facing the same call in a month.",
    photos: [IMAGES.beesSwirl, IMAGES.hiveEntrance],
    photoCaptions: [
      "Heavy traffic at an entry point means a large, established colony.",
      "Bees going in and out of a gap are a sign the nest is behind it.",
    ],
    faqs: [
      {
        q: "Should I spray the bees myself while I wait?",
        a: "No. Spraying usually makes a colony more defensive, and in South Florida it may be an Africanized colony. Keep people and pets inside and call us.",
      },
      {
        q: "Do you really answer at night?",
        a: "Yes. The line is answered 24 hours a day, 7 days a week, 365 days a year.",
      },
      {
        q: "Someone has been stung many times. What do I do?",
        a: "Call 911 first for anyone stung many times, or for anyone with swelling of the face or throat or trouble breathing. Then call us to deal with the bees.",
      },
    ],
  },
  {
    slug: "beehive-removal",
    name: "Beehive Removal",
    icon: "🍯",
    card: "Getting the bees out is half the job. We take out the whole hive, comb and honey included, so nothing is left to rot.",
    metaDescription:
      "Complete beehive removal in Palm Beach County: bees, comb and honey taken out so the hive can't return or damage your home. Call 561-572-6202.",
    intro:
      "A complete beehive removal for Palm Beach County homes and businesses: the bees, the comb and the honey all come out, and the space is cleaned and closed.",
    lede:
      "A beehive is more than bees. An established colony can build sheets of wax comb several feet long, full of honey, pollen and developing brood. Take only the bees and that comb becomes the problem: in Florida heat the wax softens, honey leaks through ceilings and walls, and the smell tells every passing swarm there is a ready-made home inside. A proper beehive removal takes all of it out.",
    includes: [
      "Removal of the full colony, alive",
      "Every sheet of comb, honey and wax",
      "Scraping and cleaning the cavity",
      "Sealing the entry so new swarms can't move in",
    ],
    steps: [
      { title: "Find the full extent", text: "We work out how far the comb runs before cutting, so nothing is missed." },
      { title: "Open cleanly", text: "We cut along joints and seams where we can, so repairs are simpler." },
      { title: "Take out bees and brood", text: "The colony is removed alive and the brood is kept with it." },
      { title: "Clear the comb", text: "All comb and honey is cut out and bagged, down to the attachment points." },
      { title: "Clean and close", text: "The cavity is cleaned and the entry sealed and screened." },
    ],
    priceFactors: [
      "Size of the hive and how long it has been there",
      "Height and access",
      "Building material: wood, stucco, concrete block or tile",
      "How much opening and repair is needed",
    ],
    after:
      "With the hive out, what is left is a clean, empty cavity and a sealed entry. If the hive damaged insulation, drywall or a ceiling, we tell you what we saw and arrange the repair.",
    photos: [IMAGES.honeycomb, IMAGES.beesOnComb],
    photoCaptions: [
      "Honeycomb left in a wall softens in the heat and leaks.",
      "An established hive holds brood, honey and pollen in its comb.",
    ],
    faqs: [
      {
        q: "Why can't you leave the comb in the wall?",
        a: "Left behind, the comb softens in the heat, leaks honey, attracts ants, roaches and rodents, and its scent draws new swarms to the same spot.",
      },
      {
        q: "How big can a hive inside a house get?",
        a: "Large colonies can fill a whole wall bay or roof section with comb. That is why we find the full extent before opening anything.",
      },
      {
        q: "Can I keep the honey?",
        a: "Honey from a wall or roof is not food-safe. It may have been near insulation, wiring or treated wood, so we remove and dispose of it.",
      },
    ],
  },
  {
    slug: "bee-swarm-removal",
    name: "Bee Swarm Removal",
    icon: "🌀",
    card: "A ball of bees on a branch, fence, mailbox or car is a swarm looking for a home. Collected quickly, it's an easy job.",
    metaDescription:
      "Bee swarm removal in Palm Beach County. Swarms on trees, fences, cars and walls collected alive before they move into your home. Call 561-572-6202.",
    intro:
      "A cluster of bees on a tree, fence, car or mailbox is a swarm resting while scouts look for a new home. Call before they choose your wall or roof.",
    lede:
      "Swarming is how honey bee colonies reproduce: the old queen leaves with about half the workers, and the group rests in a cluster while scouts look for a cavity. A swarm is usually calm, because it has no home or honey to defend. The risk is what happens next. If the scouts choose your soffit, wall or irrigation box, a simple swarm becomes a full structural removal.",
    includes: [
      "Same-day collection where possible",
      "Collecting the whole cluster, queen included, alive",
      "Moving the swarm to a managed hive",
      "Checking nearby walls and roof lines for scouts",
    ],
    steps: [
      { title: "Send a photo", text: "A photo tells us if it is a swarm or an established colony, and how high it is." },
      { title: "Set up below", text: "A ventilated box is placed under or beside the cluster." },
      { title: "Shake or brush in", text: "The cluster is shaken or brushed in; with the queen inside, the rest follow." },
      { title: "Wait for stragglers", text: "We give flying bees time to join the box before closing it." },
      { title: "Relocate", text: "The swarm is taken to a managed hive to start a new colony." },
    ],
    priceFactors: [
      "Height: a low branch versus a high palm or roof line",
      "Whether a lift or extra ladders are needed",
      "Whether the swarm has started building comb",
      "Time of day and urgency",
    ],
    after:
      "Once the cluster is gone, a few scouts may hang around for a day. If we see them checking gaps in your soffit or walls, we point those gaps out so you can seal them before the next swarm season.",
    photos: [IMAGES.swarmBranch, IMAGES.beesFlying],
    photoCaptions: [
      "A swarm resting on a branch while scouts look for a new home.",
      "Swarms are usually calm because they have no hive to defend.",
    ],
    faqs: [
      {
        q: "Will a swarm leave on its own?",
        a: "Often within a day or two. The risk is that it moves into your home instead of away from it, which turns a simple collection into a structural removal.",
      },
      {
        q: "Are swarms dangerous?",
        a: "Swarms are usually gentle, but don't disturb them, spray them or throw things at them. Keep children and pets away and call us.",
      },
      {
        q: "When is swarm season in Palm Beach County?",
        a: "Swarms peak in spring, but South Florida's mild weather means we see them in almost every month of the year.",
      },
    ],
  },
  {
    slug: "bees-in-walls",
    name: "Bees in Walls",
    icon: "🧱",
    card: "Bees going in and out of a gap in your wall won't leave by themselves. We find the colony, open the minimum and seal it.",
    metaDescription:
      "Bees in a wall in Palm Beach County? We find the colony, open the minimum, remove bees and comb alive and seal the entry. Call 24/7: 561-572-6202.",
    intro:
      "Bees going in and out of a crack, weep hole or outlet means there is a colony behind the wall. We find it, remove it alive with all its comb, and seal the way in.",
    lede:
      "Hollow walls are the perfect home for a honey bee colony: dark, dry and sheltered from the weather. In Palm Beach County we find them behind stucco, siding and drywall, inside block cores, around window frames and behind electrical boxes. Bees in a wall will not move out on their own, and blocking the hole they use only sends them looking for another way out, sometimes into the house.",
    includes: [
      "Finding the comb behind the surface before opening anything",
      "Opening from inside or outside, whichever is less disruptive",
      "Removal of the colony and every piece of comb",
      "Cleaning the cavity and sealing the entry",
    ],
    steps: [
      { title: "Trace the entry", text: "We watch where the bees go in and trace where the comb sits behind the wall." },
      { title: "Choose the side", text: "Sometimes drywall inside is easier to patch than stucco outside, sometimes it's the other way round." },
      { title: "Open the bay", text: "Only the section of wall holding the comb is opened." },
      { title: "Remove and clear", text: "Bees are removed alive and all comb, honey and wax is cut out." },
      { title: "Seal", text: "The cavity is cleaned and the outside entry sealed so the scent does not draw a new swarm." },
    ],
    priceFactors: [
      "Inside or outside access",
      "Wall material: drywall, stucco, siding or concrete block",
      "How far the comb runs",
      "Patching and painting",
    ],
    after:
      "A wall removal leaves an opening that needs closing. We can arrange the drywall, stucco and paint so you have one company from the first call to the finished wall.",
    photos: [IMAGES.beeMass, IMAGES.darkComb],
    photoCaptions: [
      "A colony inside a wall cavity can cover several feet of comb.",
      "Comb behind a wall is full of brood, honey and pollen.",
    ],
    faqs: [
      {
        q: "Can I just seal the hole the bees use?",
        a: "No. Sealing a live colony in can push bees into the house through outlets or vents, and the comb inside will still rot. Remove the colony first, then seal.",
      },
      {
        q: "Will you damage my wall?",
        a: "Some opening is needed to remove the comb. We keep it as small as possible and cut along clean lines so the repair is simple.",
      },
      {
        q: "I hear buzzing in my wall. Is it bees?",
        a: "A steady hum, especially in the warm part of the day, together with bees at a gap outside, is a strong sign. Call us and we'll confirm it.",
      },
    ],
  },
  {
    slug: "bees-in-roofs-soffits",
    name: "Bees in Roofs & Soffits",
    icon: "🏠",
    card: "Barrel tile, soffits and eaves give bees shelter. We remove colonies from roof spaces and seal the gaps they used.",
    metaDescription:
      "Bees in your roof, tiles or soffit in Palm Beach County? Live removal from roof lines, eaves and soffits, with sealing. Call 561-572-6202.",
    intro:
      "Barrel tile roofs, soffits and eaves are among the most common places for bees in Palm Beach County. We remove the colony alive, clear the comb and seal the gap.",
    lede:
      "South Florida roofs are made for bees. The space under a barrel or S-tile roof, the gaps in a vented soffit and the hollow box of an eave all give a colony shelter close to the warm roof deck. From the ground you may only see bees at one spot along the roof line; up close the comb can run along several feet of rafter bay. Removing it safely means working at height, often on fragile tile.",
    includes: [
      "Removing and re-setting tiles carefully",
      "Opening soffit and fascia panels",
      "Removing the colony and comb from the roof space",
      "Sealing and screening the entry points",
    ],
    steps: [
      { title: "Inspect from the roof and below", text: "We check the tiles, soffit and attic side to see where the comb sits." },
      { title: "Lift tiles or panels", text: "Tiles are lifted by hand and stacked; soffit panels are taken down whole where possible." },
      { title: "Remove the colony", text: "Bees and brood come out alive." },
      { title: "Clear the comb", text: "All comb is removed from rafters and the roof deck." },
      { title: "Re-set and seal", text: "Tiles and panels go back and entry gaps are screened." },
    ],
    priceFactors: [
      "Roof height and pitch",
      "Tile type and how many tiles need lifting",
      "Soffit material: vinyl, aluminum, wood or stucco",
      "Whether broken tiles or panels need replacing",
    ],
    after:
      "Roof colonies often use a gap that has been there for years. Once the colony is out, we close that gap with screen or sealant, and if a tile or panel was cracked to begin with, we tell you before we re-set it.",
    photos: [IMAGES.hiveEntrance, IMAGES.beesOnComb],
    photoCaptions: [
      "Bees working an entry gap along a roof line or soffit.",
      "Comb in a roof space sits close to the warm roof deck.",
    ],
    faqs: [
      {
        q: "Will you break my roof tiles?",
        a: "Tiles are lifted by hand and stacked carefully. Old tiles can be brittle, so if one is already cracked, we show you before it goes back.",
      },
      {
        q: "Why do bees love soffits?",
        a: "Vented soffits and eaves are shaded, dry and next to the warm roof, and they often have small gaps where panels meet.",
      },
      {
        q: "Can you get to bees on a two-story roof?",
        a: "Yes. Higher roofs take more ladder or lift work, which is reflected in the quote.",
      },
    ],
  },
  {
    slug: "bees-in-trees",
    name: "Bees in Trees",
    icon: "🌳",
    card: "From a swarm on a branch to a colony inside a hollow trunk or palm boot, we remove bees from trees without killing the tree.",
    metaDescription:
      "Bees in a tree in Palm Beach County? Swarms, hollow-trunk colonies and palm boot hives removed alive. Call 24/7: 561-572-6202.",
    intro:
      "Bees in a tree can be a passing swarm on a branch or an established colony in a hollow trunk or palm boot. Either way, we remove them alive and keep the tree healthy.",
    lede:
      "Trees give bees two kinds of home. A swarm may hang from a branch for a day or two before moving on. An established colony settles into a hollow trunk, an old wound in an oak, or the boots of a sabal palm, and builds comb there for years. In a yard, by a pool or next to a playground, both need handling with care: you want the bees gone and the tree left standing.",
    includes: [
      "Swarm collection from branches",
      "Removing colonies from hollow trunks and limbs",
      "Palm boot and frond-base colonies",
      "Advice on sealing hollows afterwards",
    ],
    steps: [
      { title: "Swarm or colony?", text: "A hanging cluster is a swarm; bees going into the trunk mean an established colony." },
      { title: "Plan access", text: "Ladders or a lift for height, and care around the tree's structure." },
      { title: "Collect the bees", text: "Swarms are boxed; established colonies are removed with their comb." },
      { title: "Clear the cavity", text: "Comb is cut out of the hollow without cutting down the tree." },
      { title: "Close the hollow", text: "Where appropriate, the hollow is screened so a new swarm can't move in." },
    ],
    priceFactors: [
      "Height of the colony in the tree",
      "Swarm versus established colony",
      "How much of the hollow has to be opened",
      "Whether an arborist is needed",
    ],
    after:
      "A tree hollow that held bees once will attract them again. We screen or close the opening where it won't harm the tree and tell you what to keep an eye on.",
    photos: [IMAGES.swarmBranch, IMAGES.beeOnFlower],
    photoCaptions: [
      "A swarm hanging from a branch, resting before it moves on.",
      "Trees and flowering yards keep colonies close to food.",
    ],
    faqs: [
      {
        q: "Do you cut the tree down?",
        a: "No. We remove the bees and comb and leave the tree standing. If the tree itself is unsafe, we'll tell you and you can call an arborist.",
      },
      {
        q: "There are bees in my palm tree. Can you help?",
        a: "Yes. Colonies often settle in the boots of sabal and other palms. We remove the bees and comb from the boots alive.",
      },
      {
        q: "Will a swarm in my tree leave by itself?",
        a: "It might, within a day or two. If it is still there after that, or bees are going into the trunk, it has probably settled in.",
      },
    ],
  },
  {
    slug: "honeycomb-removal-repair",
    name: "Honeycomb Removal & Repair",
    icon: "🔧",
    card: "Old comb left in a wall melts, leaks and draws new swarms. We clear every piece and put the structure back together.",
    metaDescription:
      "Honeycomb removal and repair in Palm Beach County. Old comb and honey cleared from walls and roofs, then the opening repaired. Call 561-572-6202.",
    intro:
      "Honeycomb left behind after bees are sprayed or die off causes stains, leaks, pests and new swarms. We remove every piece and repair the opening.",
    lede:
      "Many calls we get are not about live bees at all. Someone sprayed a hive last year, or a colony died out, and now there is honey seeping through the ceiling, a sweet smell in the room, ants on the wall, or bees coming back to the same spot. The comb is still in there. It has to come out, and the cavity has to be cleaned and closed, before the problem stops.",
    includes: [
      "Locating old comb behind walls and ceilings",
      "Removing all comb, honey and wax",
      "Cleaning honey-soaked surfaces and insulation",
      "Repairing drywall, stucco, soffits and paint",
    ],
    steps: [
      { title: "Find the comb", text: "We trace stains, smell and old entry points to find where the comb is." },
      { title: "Open the area", text: "Only the stained or affected section is opened." },
      { title: "Remove everything", text: "Comb, honey, wax and soaked insulation come out." },
      { title: "Clean and treat", text: "The cavity is cleaned so no scent is left to attract swarms." },
      { title: "Repair", text: "The opening is patched, textured and painted to match." },
    ],
    priceFactors: [
      "How much comb is left and how long it has been there",
      "How far honey has leaked into the structure",
      "Repair materials: drywall, stucco, soffit, tile",
      "Paint matching and finish",
    ],
    after:
      "A finished honeycomb job leaves the wall or ceiling closed, clean and painted, with the original bee entry sealed. If anything else needs attention, such as a ceiling stain spreading or insulation that needs replacing, we tell you before we close up.",
    photos: [IMAGES.combPiece, IMAGES.honeycomb],
    photoCaptions: [
      "Honey from old comb softens in summer heat and seeps into walls.",
      "Leftover comb keeps the smell of a hive that swarms look for.",
    ],
    faqs: [
      {
        q: "The bees were sprayed months ago. Why is honey leaking now?",
        a: "Without a colony to cool and look after it, the comb softens in the heat and the honey runs. It will keep leaking until the comb is removed.",
      },
      {
        q: "Do you do the repairs yourselves?",
        a: "Yes. We arrange the repair as part of the job, so you deal with one company from removal to finished wall.",
      },
      {
        q: "Why do bees keep coming back to the same spot?",
        a: "The old comb and wax still smell like a home. Removing it and cleaning the cavity is what stops it.",
      },
    ],
  },
  {
    slug: "commercial-hoa-bee-removal",
    name: "Commercial & HOA Bee Removal",
    icon: "🏢",
    card: "Discreet bee removal for businesses, schools, property managers and HOAs, scheduled around your customers and residents.",
    metaDescription:
      "Commercial and HOA bee removal across Palm Beach County: offices, retail, schools, condos and communities. Scheduled around you. Call 561-572-6202.",
    intro:
      "Bee removal for offices, shops, restaurants, schools, condominiums and HOA communities across Palm Beach County, done quietly and scheduled around your people.",
    lede:
      "Bees at a business entrance, a school pickup line or a pool deck are a safety problem and a liability. Commercial and community properties also come with extra needs: work that fits around opening hours, a single contact for the property manager, photos for the board, and paperwork for your records. We plan each job around those needs.",
    includes: [
      "Work scheduled before opening, after closing or at quiet times",
      "Photos and a written summary for managers and boards",
      "Multi-building and common-area inspections",
      "Live removal, sealing and repair",
    ],
    steps: [
      { title: "Site contact", text: "We agree on one point of contact and the times we can work." },
      { title: "Inspect", text: "We inspect the reported spot and nearby buildings or common areas." },
      { title: "Make it safe", text: "The area is cordoned off while we work." },
      { title: "Remove and seal", text: "Colonies are removed alive and entries sealed." },
      { title: "Report", text: "You receive photos and a short summary of what was done and what to watch." },
    ],
    priceFactors: [
      "Number of colonies and buildings",
      "Height: low-rise, mid-rise or towers",
      "Working outside normal hours",
      "Repair and paint to match the property",
    ],
    after:
      "Many communities have the same building details repeated across every unit, so a gap that let bees into one building is often found on others. We point out matching weak spots so they can be sealed before the next swarm season.",
    photos: [IMAGES.beekeeperHives, IMAGES.beekeeperFrame],
    photoCaptions: [
      "Protective gear and careful handling around busy properties.",
      "Each colony is inspected before it is moved.",
    ],
    faqs: [
      {
        q: "Can you work before we open?",
        a: "Yes. Early-morning, evening and weekend work is common for businesses and schools.",
      },
      {
        q: "Do you work with HOAs and condo associations?",
        a: "Yes. We work with property managers and boards across Palm Beach County and provide photos and a written summary for the file.",
      },
      {
        q: "We have several buildings. Can you check them all?",
        a: "Yes. We can inspect the whole property and quote each location separately.",
      },
    ],
  },
  {
    slug: "bee-proofing-prevention",
    name: "Bee Proofing & Prevention",
    icon: "🛡️",
    card: "Sealing gaps, screening vents and treating old nest sites so the next swarm passes your property by.",
    metaDescription:
      "Bee proofing in Palm Beach County: entry points sealed, vents screened and old nest sites cleaned so bees don't move back in. Call 561-572-6202.",
    intro:
      "Stop the next colony before it moves in. We seal gaps, screen vents and clean former nest sites on homes and businesses across Palm Beach County.",
    lede:
      "Scout bees look for a dry, dark cavity with a small entrance. Most Florida homes have several: a gap behind a light fixture, an unscreened attic vent, a crack where soffit meets stucco, a hollow fence post, an irrigation or meter box. Bee proofing closes those openings before a swarm finds them, and cleans up places where bees have lived before so the scent no longer draws them in.",
    includes: [
      "A walk-around inspection of the building",
      "Sealing gaps around pipes, lights, vents and soffits",
      "Screening attic and gable vents",
      "Cleaning and treating former nest sites",
    ],
    steps: [
      { title: "Inspect", text: "We walk the building and note every gap bees could use." },
      { title: "Prioritize", text: "Old nest sites and the biggest gaps come first." },
      { title: "Seal", text: "Gaps are closed with materials that suit the surface." },
      { title: "Screen", text: "Vents are screened so air still flows but bees can't get in." },
      { title: "Follow up", text: "You get a list of what was done and anything to watch." },
    ],
    priceFactors: [
      "Size of the building",
      "Number of gaps and vents",
      "Roof and soffit height",
      "Whether old comb has to be removed first",
    ],
    after:
      "Prevention is the cheapest bee removal there is. A sealed, screened home is far less likely to see a colony move in, and if one is already inside, we remove it before we seal.",
    photos: [IMAGES.waxComb, IMAGES.woodenHive],
    photoCaptions: [
      "Wax and comb scent is what draws scout bees back to an old nest site.",
      "Bees belong in a managed hive, not in your walls.",
    ],
    faqs: [
      {
        q: "Can you bee-proof while bees are still inside?",
        a: "No. Sealing a live colony in can push bees indoors. The colony must be removed first, then the entry sealed.",
      },
      {
        q: "How often should I have my home checked?",
        a: "Once a year is plenty for most homes, ideally before spring swarm season, or after any roofing or exterior work.",
      },
      {
        q: "What are the most common entry points?",
        a: "Gaps in soffits and eaves, unscreened vents, openings around pipes and lights, weep holes, hollow fence posts and meter or irrigation boxes.",
      },
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

/** The 9 services shown on the home page, as in the template. */
export const HOME_SERVICES = SERVICES.slice(0, 9);

/** Shared pricing paragraph: no numbers until the client gives them. */
export const PRICE_INTRO =
  "Bee removal prices vary a lot, because the cost depends mostly on where the colony is and how hard it is to reach safely. A swarm on a low branch is a quick job; a colony built into a second-story roof or a concrete-block wall takes far more time, equipment and repair. You get a clear price before any work starts.";
