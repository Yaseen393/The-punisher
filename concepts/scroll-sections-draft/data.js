// =========================================================
// THE PUNISHER: site data
// Shared by the home page (index.html) and the character page.
// =========================================================

// ---------- Characters (array of objects) ----------
// image: drop a photo at this path. Until then a placeholder shows.
const characters = [
  {
    id: "frank-castle",
    name: "Frank Castle",
    alias: "The Punisher",
    actor: "Jon Bernthal",
    role: "Vigilante",
    image: "assets/images/characters/frank-castle.jpg",
    short: "A former Marine who wages war on the people who killed his family.",
    bio: "Frank Castle came home from Afghanistan to his wife and two children, and lost all three in a shootout in Central Park. Presumed dead, he goes underground and hunts down everyone responsible, uncovering a conspiracy that leads back to his own unit.",
    seasons: [1, 2],
    stats: { status: "Alive", affiliation: "USMC (former)", base: "New York City" },
  },
  {
    id: "micro",
    name: "David Lieberman",
    alias: "Micro",
    actor: "Ebon Moss-Bachrach",
    role: "Ally",
    image: "assets/images/characters/micro.jpg",
    short: "An ex-NSA analyst in hiding who needs Frank as much as Frank needs him.",
    bio: "A former NSA analyst who faked his own death after finding evidence of a covert operation. Watching his family from a basement full of screens, he reaches out to the one man who can help him expose the truth.",
    seasons: [1],
    stats: { status: "Alive", affiliation: "NSA (former)", base: "New York City" },
  },
  {
    id: "karen-page",
    name: "Karen Page",
    alias: "",
    actor: "Deborah Ann Woll",
    role: "Ally",
    image: "assets/images/characters/karen-page.jpg",
    short: "A reporter who sees the man behind the Punisher.",
    bio: "A journalist at the New York Bulletin and one of the few people Frank trusts. Karen believes there is still a good man under the skull, even when the rest of the city wants him gone.",
    seasons: [1, 2],
    stats: { status: "Alive", affiliation: "New York Bulletin", base: "Hell's Kitchen" },
  },
  {
    id: "billy-russo",
    name: "Billy Russo",
    alias: "Jigsaw",
    actor: "Ben Barnes",
    role: "Antagonist",
    image: "assets/images/characters/billy-russo.jpg",
    short: "Frank's brother in arms, until he wasn't.",
    bio: "Frank's closest friend from the Marines, now running a private military company called Anvil. Charming and ambitious, Billy hides a betrayal that turns him into Frank's most personal enemy.",
    seasons: [1, 2],
    stats: { status: "Deceased", affiliation: "Anvil", base: "New York City" },
  },
  {
    id: "dinah-madani",
    name: "Dinah Madani",
    alias: "",
    actor: "Amber Rose Revah",
    role: "Agent",
    image: "assets/images/characters/dinah-madani.jpg",
    short: "A Homeland Security agent chasing the truth about Kandahar.",
    bio: "A Department of Homeland Security agent who returns from Afghanistan determined to find out who killed her partner. Her investigation puts her on a collision course with both Frank and the men he is hunting.",
    seasons: [1, 2],
    stats: { status: "Alive", affiliation: "Homeland Security", base: "New York City" },
  },
  {
    id: "curtis-hoyle",
    name: "Curtis Hoyle",
    alias: "",
    actor: "Jason R. Moore",
    role: "Ally",
    image: "assets/images/characters/curtis-hoyle.jpg",
    short: "A veteran who runs a support group and keeps Frank grounded.",
    bio: "A former Navy corpsman who lost a leg in combat and now leads a support group for veterans. Curtis is the closest thing Frank has to a conscience.",
    seasons: [1, 2],
    stats: { status: "Alive", affiliation: "U.S. Navy (former)", base: "New York City" },
  },
];

// ---------- Episodes ----------
// Episode titles, double-check against your source before submitting.
const episodes = {
  1: ["3 AM", "Two Dead Men", "Kandahar", "Resupply", "Gunner", "The Judas Goat", "Crosshairs",
      "Cold Steel", "Front Toward Enemy", "Virtue of the Vicious", "Danger Close", "Home", "Memento Mori"],
  2: ["Roadhouse Blues", "Fight or Flight", "Trouble the Water", "Scar Tissue", "One-Eyed Jacks", "Nakazat",
      "One Bad Day", "My Brother's Keeper", "Flustercluck", "The Dark Hearts of Men", "The Abyss",
      "Collision Course", "The Whirlwind"],
};

const seasonYears = { 1: 2017, 2: 2019 };

// ---------- Merch ----------
const merch = [
  { name: "Skull Logo Tee", type: "Apparel", price: 29, image: "assets/images/merch/tee.jpg" },
  { name: "Tactical Hoodie", type: "Apparel", price: 59, image: "assets/images/merch/hoodie.jpg" },
  { name: "Dog Tags", type: "Accessory", price: 19, image: "assets/images/merch/dog-tags.jpg" },
  { name: "War Journal", type: "Notebook", price: 15, image: "assets/images/merch/journal.jpg" },
];
