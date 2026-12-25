import { IMAGES, type Photo } from "./images";

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  icon: string;
  card: string;
  metaDescription: string;
  image: Photo;
  intro: string;
  sections: GuideSection[];
  /** Service slugs linked at the end of the guide. */
  related: string[];
}

export const GUIDES: Guide[] = [
  {
    slug: "found-bees-what-to-do",
    title: "Found Bees on Your Property? What to Do First",
    icon: "🧭",
    card: "The first ten minutes matter. What to do, what never to do, and when to call for emergency help.",
    metaDescription:
      "Found bees at your Palm Beach County home or business? What to do first, what never to do, and when it's an emergency.",
    image: IMAGES.holeInWall,
    intro:
      "Bees around your home are usually a calm, solvable problem. What you do in the first few minutes decides whether it stays that way. Here is the order we recommend.",
    sections: [
      {
        heading: "1. Keep people and pets away",
        paragraphs: [
          "Bring children and pets indoors, close windows and doors on that side of the building, and switch off loud equipment nearby: mowers, blowers and pressure washers all disturb a colony. If the bees are near a doorway, use another door for now.",
        ],
      },
      {
        heading: "2. Don't spray, block or knock",
        paragraphs: [
          "Spraying a colony with water, insecticide or a hose makes it defensive and rarely kills the bees inside a wall. Blocking the hole they use can push them into the house through outlets and vents. Knocking down a swarm scatters thousands of bees.",
        ],
      },
      {
        heading: "3. Take a photo from a distance",
        paragraphs: [
          "A photo from a safe distance tells us a lot: whether it's a swarm or an established colony, how high it is, and what will need to be opened. Zoom in rather than walking closer.",
        ],
      },
      {
        heading: "4. Is it an emergency?",
        paragraphs: ["Call right away, day or night, if any of these are true:"],
        list: [
          "Bees are stinging or chasing people or animals",
          "Someone in the household is allergic to stings",
          "Bees are inside the living space",
          "A swarm is at a doorway, school, playground or business entrance",
          "Animals are tied up or penned near the bees",
        ],
      },
      {
        heading: "5. Call for a live removal",
        paragraphs: [
          "Honey bees are valuable pollinators, and a live removal takes the whole colony and its comb out so the problem doesn't come back. Our line is answered 24 hours a day, 7 days a week, 365 days a year.",
          "If anyone has been stung many times, or has swelling of the face or throat or trouble breathing, call 911 first.",
        ],
      },
    ],
    related: ["emergency-bee-removal", "live-bee-removal", "bee-swarm-removal"],
  },
  {
    slug: "swarm-vs-hive",
    title: "Swarm or Hive? How to Tell the Difference",
    icon: "🔍",
    card: "A cluster on a branch and bees going in and out of a wall are very different jobs. Here's how to tell.",
    metaDescription:
      "Is it a bee swarm or an established hive? How to tell the difference, why it matters and what each costs to fix in Palm Beach County.",
    image: IMAGES.clusterOnStucco,
    intro:
      "The first question we ask on every call is whether you're looking at a swarm or a hive. The answer changes how urgent the job is, how long it takes and what it costs.",
    sections: [
      {
        heading: "What a swarm looks like",
        paragraphs: [
          "A swarm is a ball or beard of bees hanging from a branch, fence, mailbox, eave or car, out in the open. There is no comb. It happens when a colony splits: the old queen leaves with about half the workers and they rest while scouts search for a new home.",
          "Swarms are usually calm because they have no brood or honey to defend. They often move on within a day or two.",
        ],
      },
      {
        heading: "What a hive looks like",
        paragraphs: [
          "An established colony lives inside something: a wall, roof, soffit, tree trunk, meter box or shed. From outside you usually see a steady stream of bees going in and out of one gap. Inside there is comb, sometimes a lot of it, full of brood, honey and pollen.",
        ],
        list: [
          "Bees flying in and out of a single gap all day",
          "A humming sound behind a wall or ceiling",
          "Honey stains, a sweet smell or wax at the spot",
          "The bees are still there after several days",
        ],
      },
      {
        heading: "Why the difference matters",
        paragraphs: [
          "A swarm is a quick collection. A hive means opening part of the structure, taking out the colony and every piece of comb, and sealing the gap. It takes longer and costs more, which is why calling while it's still a swarm is the cheapest outcome.",
        ],
      },
      {
        heading: "Not sure? Send a photo",
        paragraphs: [
          "Take a photo from a safe distance and call or text us. We'll tell you which it is and what happens next.",
        ],
      },
    ],
    related: ["bee-swarm-removal", "beehive-removal", "bees-in-walls"],
  },
  {
    slug: "africanized-bees-south-florida",
    title: "Africanized Honey Bees in South Florida: What to Know",
    icon: "⚠️",
    card: "Africanized honey bees live in Florida. They look the same as gentle bees. How to stay safe around any colony.",
    metaDescription:
      "Africanized honey bees in Palm Beach County: how they differ, why you can't tell by looking, and how to stay safe around any bee colony.",
    image: IMAGES.boxLidComb,
    intro:
      "Africanized honey bees are established in Florida, including South Florida. They are the same species as European honey bees, but they defend their nest far more strongly. Here's what that means for you.",
    sections: [
      {
        heading: "You can't tell by looking",
        paragraphs: [
          "Africanized and European honey bees look almost identical. Telling them apart needs lab tests. What differs is behavior: Africanized colonies react to disturbance faster, send out more defenders and chase further.",
        ],
      },
      {
        heading: "Treat every colony with respect",
        paragraphs: [
          "Because you can't tell them apart, treat every unknown colony as if it might be defensive. Most bee incidents happen when someone disturbs a nest without knowing it was there, often with a mower, trimmer or blower.",
        ],
        list: [
          "Look before you mow, trim or clear brush",
          "Keep children and pets away from any colony",
          "Never spray, hit or throw things at bees",
          "Check meter boxes, irrigation valves and sheds before opening them",
        ],
      },
      {
        heading: "If bees start chasing you",
        paragraphs: [
          "Run straight away and get inside a building or car. Cover your face if you can. Don't swat, and don't jump into water: bees wait at the surface. Once you're safe, call 911 if you've been stung many times or feel unwell.",
        ],
      },
      {
        heading: "How we handle defensive colonies",
        paragraphs: [
          "We approach every colony as potentially defensive, with full protective gear, the area kept clear, and calm, slow work. Defensive colonies are still removed alive and the comb is taken out, so the site doesn't attract another colony.",
        ],
      },
    ],
    related: ["emergency-bee-removal", "live-bee-removal", "bee-proofing-prevention"],
  },
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
