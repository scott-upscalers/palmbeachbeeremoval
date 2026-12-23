/**
 * Every image the site uses, with alt text.
 * PLACEHOLDERS: free Unsplash photos (all URLs checked 2026-12-23) until the client sends
 * their own job photos. Captions describe the photo, never a specific job.
 */
export interface Photo {
  src: string;
  alt: string;
}

const unsplash = (id: string, alt: string): Photo => ({
  src: `https://images.unsplash.com/photo-${id}?w=1600&q=80&auto=format&fit=crop`,
  alt,
});

export const IMAGES = {
  heroBg: unsplash("1785762857363-b284f4f57bcb", ""),
  beesOnComb: unsplash("1647427062468-74ff21e8934f", "Honey bees working capped and open honeycomb cells"),
  darkComb: unsplash("1785762856934-c04fc8a112a1", "Dense cluster of honey bees covering a honeycomb"),
  waxComb: unsplash("1581271064038-11cf1c43a0b2", "Four honey bees on pale beeswax honeycomb"),
  frameOfBees: unsplash("1586779161164-d89795b07b71", "Beekeeper lifting a wooden frame covered in honey bees"),
  beeMass: unsplash("1785762856852-ed88e87f7ff9", "Close-up of a mass of honey bees on their hive"),
  honeycomb: unsplash("1623018697148-8350cf18e64e", "Golden honeycomb with cells full of honey"),
  combPiece: unsplash("1773957949187-c7e9b989bcbf", "A cut piece of honeycomb dripping with honey"),
  hiveEntrance: unsplash("1531254722074-92eebf4045ae", "Honey bees flying in and out of a hive entrance"),
  beesFlying: unsplash("1555692241-2eeb2a28ad22", "Honey bees in flight against a green background"),
  beesSwirl: unsplash("1555773443-464ec72c8515", "Honey bees taking off from a busy colony"),
  beekeeperFrame: unsplash("1760719562497-7b55ee9f7b1d", "Beekeeper in a veil inspecting a frame of bees outdoors"),
  beekeeperHives: unsplash("1784623153678-99c506c9ae22", "Beekeeper in a protective suit working beside stacked hive boxes"),
  beekeeperYellow: unsplash("1758522964422-b4d6bb0f1318", "Beekeeper in a yellow suit holding up a frame of honeycomb"),
  swarmBranch: unsplash("1682850946086-e452febcbc6a", "A swarm of honey bees clustered along a tree branch"),
  woodenHive: unsplash("1773745171827-588403593153", "Wooden beehive on metal legs in a grassy yard"),
  beekeeperTending: unsplash("1758522965377-d61df18c7914", "Beekeeper in a veil tending an open hive box"),
  beeOnFlower: unsplash("1589526261866-ab0d34f8dc19", "Honey bee gathering pollen from a yellow flower"),
  beekeeperBoxes: unsplash("1569393875125-38ebacc5288d", "Beekeeper lifting a honey frame from a white hive box"),
  hiveInField: unsplash("1691953510505-fb7885c24737", "Managed beehive set up in a quiet orchard"),
} as const satisfies Record<string, Photo>;
