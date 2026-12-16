// =========================================================
// THE PUNISHER: character data
// Shared by index.html (characters preview) and character.html (profile page).
// "featured" characters get the "One man. Two identities." treatment on the home page.
// =========================================================

const characters = [
  {
    id: "frank-castle",
    name: "Frank Castle",
    alias: "The Punisher",
    actor: "Jon Bernthal",
    featured: true,
    role: "Ex-Marine · Husband · Father",
    aliasRole: "Vigilante",
    image: "assets/images/characters/frank-castle.jpg",
    imagePos: "60% 35%",
    aliasImage: "assets/images/characters/the-punisher.jpg",
    aliasImagePos: "60% 25%",
    short: "A decorated Marine who lost his family in a Central Park shootout, and turned his grief into a one-man war.",
    bio: "Frank Castle came home from war to a wife and two children he barely knew. When they were killed in a shootout in Central Park, the official story called it bad luck. It wasn't. Frank tore through the gangs, then the people behind them, and found a conspiracy that led back to a covert operation he served on in Afghanistan. Now known as the Punisher, he lives by one rule: the guilty don't get a second chance."
  },
  {
    id: "billy-russo",
    name: "Billy Russo",
    alias: "Jigsaw",
    actor: "Ben Barnes",
    featured: true,
    role: "Ex-Marine · Anvil CEO",
    aliasRole: "Scarred · Out for revenge",
    image: "assets/images/characters/billy-russo.jpg",
    imagePos: "50% 30%",
    aliasImage: "assets/images/characters/jigsaw.jpg",
    aliasImagePos: "60% 40%",
    short: "Frank's closest friend from the Marines, now running a private military company, and hiding a betrayal.",
    bio: "Billy Russo served beside Frank and was the closest thing he had to a brother. After the war he built Anvil, a polished private military company, and a life of money and charm. But Billy was part of the conspiracy that got Frank's family killed. When Frank found out, he made sure Billy's face would carry the truth. Scarred and hiding behind a cracked mask, Billy returns as Jigsaw, with no memory of what he did and every reason to want Frank dead."
  },
  {
    id: "curtis-hoyle",
    name: "Curtis Hoyle",
    alias: null,
    actor: "Jason R. Moore",
    featured: false,
    role: "Navy Corpsman · Support Group Leader",
    image: "assets/images/characters/curtis-hoyle.jpg",
    imagePos: "50% 20%",
    short: "A Navy veteran who runs a support group for returning soldiers, and is one of the few people Frank trusts.",
    bio: "Curtis Hoyle was a Navy corpsman who served with Frank and Billy and lost a leg in combat. Back home, he runs a support group that helps veterans deal with what the war left them with. Curtis is Frank's conscience: one of the only people who knows he's alive, and the one who keeps telling him there's still a way back."
  },
  {
    id: "dinah-madani",
    name: "Dinah Madani",
    alias: null,
    actor: "Amber Rose Revah",
    featured: false,
    role: "Homeland Security Agent",
    image: "assets/images/characters/dinah-madani.jpg",
    imagePos: "50% 30%",
    short: "A Homeland Security agent who won't stop digging into a cover-up, even when it puts her in the crossfire.",
    bio: "Dinah Madani is a determined Homeland Security agent fresh from an assignment in Kandahar. While investigating the death of her partner, she uncovers a covert program the government wants buried, and the trail leads straight to Frank Castle. Sharp, stubborn and hard to scare, she becomes an uneasy ally in exposing the truth."
  }
];


// =========================================================
// Episodes (2 seasons, 13 episodes each)
// =========================================================
const seasons = [
  {
    number: 1,
    year: 2017,
    summary: "Frank hunts the men behind his family's murder, and uncovers a conspiracy that leads back to Kandahar.",
    episodes: [
      "3 AM",
      "Two Dead Men",
      "Kandahar",
      "Resupply",
      "Gunner",
      "The Judas Goat",
      "Crosshairs",
      "Cold Steel",
      "Front Toward Enemy",
      "Virtue of the Vicious",
      "Danger Close",
      "Home",
      "Memento Mori"
    ]
  },
  {
    number: 2,
    year: 2019,
    summary: "Frank is dragged back to protect a girl on the run, while a scarred Billy Russo returns as Jigsaw.",
    episodes: [
      "Roadhouse Blues",
      "Fight or Flight",
      "Trouble the Water",
      "Scar Tissue",
      "One-Eyed Jacks",
      "Nakazat",
      "One Bad Day",
      "My Brother's Keeper",
      "Flustercluck",
      "The Dark Hearts of Men",
      "The Abyss",
      "Collision Course",
      "The Whirlwind"
    ]
  }
];


// =========================================================
// Merch (poster: true puts the image in a print frame)
// =========================================================
const merch = [
  {
    name: "Skull Tee",
    category: "Apparel",
    image: "assets/images/merch/skull-tee.png",
    price: 28,
    badge: "Best seller",
    desc: "Acid-washed black tee with a cracked skull print on the front."
  },
  {
    name: "Punisher Hoodie",
    category: "Apparel",
    image: "assets/images/merch/hoodie.png",
    price: 55,
    badge: "New",
    desc: "Black hoodie with the logo on the front and a giant skull on the back."
  },
  {
    name: "Frank Castle Print",
    category: "Posters",
    image: "assets/images/characters/frank-castle.jpg",
    poster: true,
    price: 18,
    desc: "Comic-style art print on matte paper. 30 × 40 cm."
  },
  {
    name: "The Punisher Print",
    category: "Posters",
    image: "assets/images/characters/the-punisher.jpg",
    poster: true,
    price: 18,
    desc: "Frank, off duty and still armed. Comic-style art print, 30 × 40 cm."
  },
  {
    name: "Jigsaw Print",
    category: "Posters",
    image: "assets/images/characters/jigsaw.jpg",
    poster: true,
    price: 18,
    badge: "Limited",
    desc: "Billy Russo behind the cracked mask. Comic-style art print, 30 × 40 cm."
  },
  {
    name: "Skull Dog Tags",
    category: "Gear",
    image: "assets/images/merch/dog-tags.png",
    price: 22,
    desc: "Two tags on a ball chain: a cut-out skull and a comic art print."
  },
  {
    name: "Skull Pendant",
    category: "Gear",
    image: "assets/images/merch/skull-pendant.png",
    price: 15,
    desc: "Stainless steel skull pendant on a black cord."
  }
];
