/**
 * Every photo the site uses. All are the client's own job photos and video stills
 * (received 2026-12-25), sorted into public/images/<service-slug>/, cropped to the 4:3 photo
 * frame and stripped of GPS data. Captions describe the photo; never name a customer or address.
 */
export interface Photo {
  src: string;
  alt: string;
  caption: string;
}

const photo = (path: string, alt: string, caption: string): Photo => ({
  src: `/images/${path}.jpg`,
  alt,
  caption,
});

/** Decorative home hero background (sits under a dark green overlay). */
export const HERO_BG = "/images/general/hero-bees-in-wall.jpg";

export const IMAGES = {
  // Live bee removal
  colonyOnBoard: photo(
    "live-bee-removal/beekeeper-holding-removed-colony",
    "Beekeeper holding up a wooden panel with honeycomb and a full colony of bees attached",
    "A whole colony lifted out on its panel, comb and bees together.",
  ),
  beesBehindMesh: photo(
    "live-bee-removal/live-bees-behind-mesh-screen",
    "Hundreds of live honey bees seen through a round mesh screen",
    "Bees collected alive behind a mesh screen, ready to be moved.",
  ),
  openedCeiling: photo(
    "live-bee-removal/opened-ceiling-full-of-bees",
    "Opened ceiling with insulation pulled back and thousands of honey bees on comb",
    "Insulation pulled back to reach a colony above a ceiling.",
  ),
  openedEave: photo(
    "live-bee-removal/colony-inside-opened-eave",
    "Opened stucco eave showing long combs covered by a large honey bee colony",
    "An eave opened just enough to reach the whole colony.",
  ),
  // Bee rescue & relocation
  hiveBoxes: photo(
    "bee-rescue-relocation/blue-hive-boxes-in-bee-yard",
    "Rows of blue managed hive boxes on pallets beside trees",
    "Managed hive boxes, where relocated colonies get a fresh start.",
  ),
  queenClip: photo(
    "bee-rescue-relocation/bees-in-queen-clip",
    "Honey bees held safely inside a small metal queen clip",
    "A queen clip keeps the queen safe while the colony is moved.",
  ),
  // Emergency
  colonyByHouse: photo(
    "emergency-bee-removal/large-colony-under-house-eave",
    "Very large honey bee colony covering the corner under a house eave",
    "A colony this size on a house is a call-now job.",
  ),
  beesIntoGap: photo(
    "emergency-bee-removal/bees-streaming-into-roof-gap",
    "Line of honey bees walking into a gap below roof tiles",
    "Steady traffic at one gap means the nest is right behind it.",
  ),
  // Beehive removal
  utilityBoxLid: photo(
    "beehive-removal/beekeeper-lifting-utility-box-lid-with-hive",
    "Beekeeper lifting a green utility box lid with rows of honeycomb and bees hanging from it",
    "A hive built onto the underside of a utility box lid.",
  ),
  hiveInStucco: photo(
    "beehive-removal/hive-inside-opened-stucco",
    "Opened stucco showing sheets of honeycomb covered in honey bees",
    "Behind the stucco: sheet after sheet of comb, covered in bees.",
  ),
  boxLidComb: photo(
    "beehive-removal/honey-bee-comb-on-utility-box-lid",
    "Close-up of honey bees packed over comb attached to a utility box lid",
    "Every sheet of comb comes out with the bees.",
  ),
  propaneLid: photo(
    "beehive-removal/hive-under-propane-tank-lid",
    "Rows of white honeycomb and honey bees on the underside of a propane tank lid",
    "Hives turn up in odd places, like under a propane tank lid.",
  ),
  // Swarms
  swarmInTree: photo(
    "bee-swarm-removal/hand-under-swarm-in-tree",
    "Bare hand resting against a swarm of honey bees hanging in a tree",
    "Swarms are usually calm, because they have no hive to defend.",
  ),
  clusterOnStucco: photo(
    "bee-swarm-removal/bee-cluster-on-stucco-wall",
    "Cluster of honey bees gathered on a white stucco wall near the ground",
    "A cluster resting on a stucco wall, close to the ground.",
  ),
  clusterOnPost: photo(
    "bee-swarm-removal/bees-clustered-on-white-post",
    "Honey bees clustered on the side of a white post among plants",
    "Bees will settle on almost anything, even a garden post.",
  ),
  nestBox: photo(
    "bee-swarm-removal/bees-covering-wooden-nest-box",
    "Thousands of honey bees covering a wooden nest box on a tree trunk",
    "Thousands of bees covering a wooden nest box on a tree.",
  ),
  // Walls
  openedWall: photo(
    "bees-in-walls/opened-wall-full-of-bees",
    "Opened wall cavity between wooden studs, completely filled with honey bees",
    "One opened wall cavity, filled edge to edge with bees.",
  ),
  holeInWall: photo(
    "bees-in-walls/bees-around-hole-in-wall",
    "Honey bees gathered around a small hole in a painted wall",
    "A small hole in the wall is all a colony needs to move in.",
  ),
  thermalCamera: photo(
    "bees-in-walls/thermal-camera-showing-warm-spot",
    "Thermal camera screen showing a bright warm spot near a ceiling",
    "A thermal camera shows warm spots, so we open only where we need to.",
  ),
  beesOnWall: photo(
    "bees-in-walls/bees-gathered-on-textured-wall",
    "Two groups of honey bees gathered on a textured exterior wall",
    "Bees gathering on an outside wall are worth checking early.",
  ),
  // Roofs & soffits
  combUnderEave: photo(
    "bees-in-roofs-soffits/honeycomb-under-tile-roof-eave",
    "Large honeycomb covered in bees hanging under the eave of a tile roof",
    "Open comb built under the eave of a tile roof.",
  ),
  openedSoffit: photo(
    "bees-in-roofs-soffits/comb-inside-opened-wood-soffit",
    "Opened wooden soffit with rows of golden honeycomb inside",
    "With the soffit panel off, the comb comes into view.",
  ),
  soffitComb: photo(
    "bees-in-roofs-soffits/layers-of-comb-in-soffit",
    "Layers of honeycomb and bees inside an opened soffit",
    "Layer on layer of comb inside a soffit.",
  ),
  brickEave: photo(
    "bees-in-roofs-soffits/hive-in-eave-above-brick-wall",
    "Honeycomb and bees on both sides of a wooden beam in an eave above a brick wall",
    "Comb on both sides of a beam, above a brick wall.",
  ),
  stuccoSoffit: photo(
    "bees-in-roofs-soffits/comb-in-stucco-soffit",
    "Rows of honeycomb filling an opened stucco soffit under a tile roof",
    "Rows of comb filling a stucco soffit.",
  ),
  // Trees
  hiveInTree: photo(
    "bees-in-trees/open-air-hive-in-tree",
    "Open-air honey bee hive with several combs hanging from a tree branch",
    "An open-air hive with several combs, high in a tree.",
  ),
  beekeeperInLift: photo(
    "bees-in-trees/beekeeper-in-lift-with-hive-from-tree",
    "Beekeeper standing in a blue boom lift holding a hive removed from a tree",
    "High hives come down by lift, comb and bees together.",
  ),
  hiveInOak: photo(
    "bees-in-trees/hive-in-oak-reached-by-bucket-lift",
    "Honeycomb hanging between oak limbs beside a bucket lift",
    "Reaching comb between oak limbs without harming the tree.",
  ),
  palmCrown: photo(
    "bees-in-trees/pointing-to-palm-crown",
    "Hand pointing to the crown of a palm tree between two buildings",
    "Palm crowns are easy to miss and a common place for bees.",
  ),
  // Honeycomb removal & repair (one roof, in order)
  combFromRoof: photo(
    "honeycomb-removal-repair/comb-cut-out-of-roof",
    "Honeycomb full of honey laid out beside an opened roof deck with bees",
    "The roof opened, with comb and honey cut out piece by piece.",
  ),
  newWood: photo(
    "honeycomb-removal-repair/new-wood-closing-roof-opening",
    "New wood panel fitted over the opening in a tile roof",
    "The empty space closed with new wood.",
  ),
  membrane: photo(
    "honeycomb-removal-repair/roof-repair-membrane-sealed",
    "Roof repair sealed with membrane and black roofing cement, tiles set aside",
    "Membrane and roofing cement seal the repair.",
  ),
  tilesBack: photo(
    "honeycomb-removal-repair/tile-roof-back-in-place",
    "Finished tile roof with all tiles back in place",
    "Tiles back in place and the roof closed up.",
  ),
  // Commercial & HOA
  townhouseRoof: photo(
    "commercial-hoa-bee-removal/pointing-to-townhouse-roof-line",
    "Hand pointing to the roof line of a row of three-story townhouses",
    "Checking the roof line of a townhouse row for the entry point.",
  ),
  highEave: photo(
    "commercial-hoa-bee-removal/colony-under-high-eave",
    "Dark cluster of honey bees under a high eave of a stucco building",
    "Height matters: a colony tucked under a high eave.",
  ),
  restaurantSign: photo(
    "commercial-hoa-bee-removal/bees-on-restaurant-sign",
    "Large cluster of honey bees covering the post below a red restaurant sign",
    "A large cluster below a restaurant sign, right by the road.",
  ),
  // Bee proofing & prevention
  wallVent: photo(
    "bee-proofing-prevention/bees-around-wall-vent",
    "Honey bees flying around an unscreened vent hood on a stucco wall",
    "An unscreened vent is an open door for scout bees.",
  ),
  roofEdgeGap: photo(
    "bee-proofing-prevention/gap-under-roof-edge",
    "Gap between a roof edge and the soffit with bees flying nearby",
    "Gaps where the roof meets the soffit are easy to overlook.",
  ),
  tileGap: photo(
    "bee-proofing-prevention/pointing-to-gap-between-roof-tiles",
    "Hand pointing to a gap between two roof tiles",
    "Pointing out a gap between roof tiles before bees find it.",
  ),
  sealedOpening: photo(
    "bee-proofing-prevention/roof-opening-sealed",
    "Old bee entry on a roof sealed with black roofing cement",
    "An old nest site sealed so the next swarm can't get in.",
  ),
  // Team
  marketStall: photo(
    "team/florida-honey-bees-market-stall",
    "Smiling beekeeper in a green Florida Honey Bees shirt behind a market stall of local honey",
    "Iam Hedendal's Florida Honey Bees market stall.",
  ),
} as const satisfies Record<string, Photo>;
