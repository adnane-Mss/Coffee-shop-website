/* ============================================================
   Black & Brown — site content
   ============================================================ */

const CAFE = {
  name: "Black & Brown",
  slogan: "Taste the Art of Coffee",
  tagline: "Specialty coffee roaster in the heart of Rabat",
  address: "42 Rue des Cedres Imaginaires, Hassan, Rabat 10050",
  phone: "+212 5 37 00 00 00",
  email: "hello@blackandbrown.ma",
  hours: [
    { days: "Monday – Friday", time: "07:30 – 21:00" },
    { days: "Saturday", time: "08:00 – 22:00" },
    { days: "Sunday", time: "09:00 – 20:00" },
  ],
};

const MENU = [
  {
    id: "espresso",
    name: "Espresso",
    icon: "☕",
    items: [
      {
        name: "Signature Espresso",
        desc: "Double shot of our house blend — dark chocolate, toasted hazelnut and a syrupy finish.",
        price: 18,
        img: "https://images.pexels.com/photos/19257831/pexels-photo-19257831.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
        tag: "House blend",
      },
      {
        name: "Cortado",
        desc: "Equal parts espresso and silky steamed milk served in a small glass. Strong, smooth, quick.",
        price: 22,
        img: "https://images.pexels.com/photos/16523911/pexels-photo-16523911.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        name: "Cappuccino",
        desc: "Classic thirds — espresso, steamed milk and a thick cap of foam dusted with cocoa.",
        price: 30,
        img: "https://images.pexels.com/photos/11385490/pexels-photo-11385490.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        name: "Flat White",
        desc: "Velvety micro-foam over a double ristretto. Small cup, big flavour.",
        price: 28,
        img: "https://images.pexels.com/photos/5864226/pexels-photo-5864226.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        name: "Caramel Latte",
        desc: "Our espresso with house-made caramel and steamed milk, finished with latte art.",
        price: 34,
        img: "https://images.pexels.com/photos/20541342/pexels-photo-20541342.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
        tag: "Favourite",
      },
    ],
  },
  {
    id: "filter",
    name: "Filter",
    icon: "🫖",
    items: [
      {
        name: "V60 Pour-Over",
        desc: "Single-origin brewed by the cup. Ask your barista for this week's rotating African lot.",
        price: 35,
        img: "https://images.pexels.com/photos/9623369/pexels-photo-9623369.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
        tag: "Single origin",
      },
      {
        name: "Chemex for Two",
        desc: "A slow-brewed pot for sharing — bright, clean and meant for long conversations.",
        price: 45,
        img: "https://images.pexels.com/photos/207271/pexels-photo-207271.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        name: "French Press",
        desc: "Full-bodied and rustic. Coarse-ground, four minutes steeped, poured at the table.",
        price: 28,
        img: "https://images.pexels.com/photos/12039010/pexels-photo-12039010.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        name: "AeroPress",
        desc: "Sweet, tea-like and crystal clear. Our baristas' favourite way to taste a new roast.",
        price: 32,
        img: "https://images.pexels.com/photos/23915879/pexels-photo-23915879.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        name: "Batch Brew",
        desc: "Freshly ground filter coffee, brewed in small batches all morning. Fast and honest.",
        price: 22,
        img: "https://images.pexels.com/photos/20066398/pexels-photo-20066398.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
    ],
  },
  {
    id: "cold",
    name: "Cold Coffee",
    icon: "🧊",
    items: [
      {
        name: "Iced Latte",
        desc: "Double espresso over ice with cold milk. Simple, refreshing, always right.",
        price: 35,
        img: "https://images.pexels.com/photos/4869290/pexels-photo-4869290.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        name: "Cold Brew",
        desc: "Steeped for 18 hours — naturally sweet with notes of cocoa and orange.",
        price: 38,
        img: "https://images.pexels.com/photos/18997241/pexels-photo-18997241.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
        tag: "18h steep",
      },
      {
        name: "Espresso Tonic",
        desc: "A shot of espresso over artisanal tonic, ice and a twist of lime. Sparkling and bold.",
        price: 40,
        img: "https://images.pexels.com/photos/39218055/pexels-photo-39218055.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        name: "Iced Spanish Latte",
        desc: "Espresso, condensed milk and cold milk over ice. Sweet, creamy, dangerously good.",
        price: 42,
        img: "https://images.pexels.com/photos/16785688/pexels-photo-16785688.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        name: "Affogato",
        desc: "A scoop of vanilla gelato drowned in a hot double shot. Dessert and coffee in one.",
        price: 45,
        img: "https://images.pexels.com/photos/33029959/pexels-photo-33029959.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
    ],
  },
  {
    id: "tea",
    name: "Tea",
    icon: "🍵",
    items: [
      {
        name: "Moroccan Mint Tea",
        desc: "Gunpowder green tea with fresh mint, poured the traditional way. Served with smiles.",
        price: 20,
        img: "https://images.pexels.com/photos/34876374/pexels-photo-34876374.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
        tag: "Local classic",
      },
      {
        name: "Earl Grey",
        desc: "Black tea scented with bergamot, served in a vintage porcelain pot.",
        price: 22,
        img: "https://images.pexels.com/photos/5985229/pexels-photo-5985229.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        name: "Matcha Latte",
        desc: "Ceremonial-grade matcha whisked to order with your choice of milk, hot or iced.",
        price: 38,
        img: "https://images.pexels.com/photos/6653897/pexels-photo-6653897.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        name: "Chai Latte",
        desc: "Black tea simmered with cinnamon, cardamom and ginger, topped with steamed milk.",
        price: 32,
        img: "https://images.pexels.com/photos/34318765/pexels-photo-34318765.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        name: "Hibiscus Iced Tea",
        desc: "Karkadé flowers cold-infused with a touch of honey. Ruby red and caffeine-free.",
        price: 25,
        img: "https://images.pexels.com/photos/7231624/pexels-photo-7231624.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
    ],
  },
  {
    id: "pastries",
    name: "Pastries",
    icon: "🥐",
    items: [
      {
        name: "Butter Croissant",
        desc: "Laminated over three days, baked every morning. Shatteringly crisp, golden inside.",
        price: 18,
        img: "https://images.pexels.com/photos/20002837/pexels-photo-20002837.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        name: "Almond Croissant",
        desc: "Twice-baked with almond cream and toasted flakes. Best before 10am — seriously.",
        price: 24,
        img: "https://images.pexels.com/photos/30853716/pexels-photo-30853716.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        name: "Chebakia Plate",
        desc: "Sesame and honey pastries, grandma-approved. Perfect alongside mint tea.",
        price: 15,
        img: "https://images.pexels.com/photos/12660003/pexels-photo-12660003.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
        tag: "Moroccan",
      },
      {
        name: "Banana Bread",
        desc: "Slow-baked with dark chocolate chunks and a coffee-sugar crust.",
        price: 22,
        img: "https://images.pexels.com/photos/32802349/pexels-photo-32802349.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        name: "Cinnamon Roll",
        desc: "Pull-apart fluffy rolls with caramelised cinnamon swirl and vanilla glaze.",
        price: 26,
        img: "https://images.pexels.com/photos/4129384/pexels-photo-4129384.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
    ],
  },
];

const GALLERY = [
  {
    src: "https://images.pexels.com/photos/35518412/pexels-photo-35518412.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Warm rustic interior of the coffee house with vintage decor",
  },
  {
    src: "https://images.pexels.com/photos/4927237/pexels-photo-4927237.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Barista pouring latte art into a ceramic cup",
  },
  {
    src: "https://images.pexels.com/photos/18428694/pexels-photo-18428694.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Coffee beans roasting inside the drum roaster",
  },
  {
    src: "https://images.pexels.com/photos/32132452/pexels-photo-32132452.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Ambient lighting and rustic corners of the shop",
  },
  {
    src: "https://images.pexels.com/photos/2159153/pexels-photo-2159153.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Close-up of milk being poured to create latte art",
  },
  {
    src: "https://images.pexels.com/photos/672997/pexels-photo-672997.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Stylish vintage corner with inspirational quotes on the wall",
  },
  {
    src: "https://images.pexels.com/photos/8616015/pexels-photo-8616015.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "A cappuccino served beside a breakfast menu on the table",
  },
  {
    src: "https://images.pexels.com/photos/7898213/pexels-photo-7898213.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Warm wooden furniture and vintage details of the cafe",
  },
];

const EVENTS = [
  {
    title: "Latte Art Throwdown",
    date: "Fri, 26 December",
    time: "19:00 – 22:00",
    desc: "Our monthly battle of the pitchers. Watch (or join!) local baristas duel cup by cup — the crowd picks the winner. Free entry, good vibes guaranteed.",
    front: "vs.",
    img: "https://images.pexels.com/photos/15362788/pexels-photo-15362788.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  },
  {
    title: "Cupping Sunday",
    date: "Sun, 28 December",
    time: "11:00 – 12:30",
    desc: "Taste this season's arrivals side by side with our roasters. Learn to slurp like a pro and vote for the next single origin we stock.",
    front: "☕",
    img: "https://images.pexels.com/photos/32119572/pexels-photo-32119572.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  },
  {
    title: "Vinyl & Brew Night",
    date: "Fri, 2 January",
    time: "20:00 – 23:30",
    desc: "Bring a record, drink coffee after dark. Slow brews, slow grooves and the shop all to ourselves. Pastries at half price after 22:00.",
    front: "♪",
    img: "https://images.pexels.com/photos/34654509/pexels-photo-34654509.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  },
];

const TESTIMONIALS = [
  {
    name: "Salma B.",
    role: "Design student, Rabat",
    quote: "I basically live here during exam season. The caramel latte is unbeatable and nobody rushes you out — the corner table by the window is mine.",
    rating: 5,
  },
  {
    name: "Youssef E.",
    role: "Photographer",
    quote: "Best light in the city and the flat white actually tastes like the ones I had in Lisbon. The roastery smell when you walk in? Unreal.",
    rating: 5,
  },
  {
    name: "Aya K.",
    role: "Coffee curious",
    quote: "I came for the pretty cups and stayed for the V60. The baristas explain everything without making you feel like a beginner.",
    rating: 5,
  },
  {
    name: "Mehdi R.",
    role: "Software developer",
    quote: "Cold brew on a Rabat summer afternoon is a personality change. Fast wifi, honest prices in MAD, and the playlist is always on point.",
    rating: 4,
  },
];

const POSTS = [
  {
    id: "from-cherry-to-cup",
    title: "From Cherry to Cup: How We Roast",
    date: "12 December 2025",
    tag: "Roasting",
    readTime: "4 min read",
    excerpt:
      "Every Wednesday the whole shop smells like caramel. Here is what happens between the green beans arriving and your first sip.",
    img: "https://images.pexels.com/photos/6280320/pexels-photo-6280320.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    content: [
      "Every Wednesday morning, before the first customer walks in, the roaster is already warm. Green coffee arrives in heavy jute sacks from cooperatives in Ethiopia, Kenya and Colombia, and it looks nothing like the dark beans you see in the hopper — pale, dense, a little like dried lentils.",
      "Roasting is where the magic is earned. Our drum roaster is over forty years old, patched and repainted, but it holds heat like nothing built today. We charge the beans at 190°C, watch the temperature like hawks, and listen. Coffee talks: the first crack sounds like popcorn, faint and wet; the second crack, if we let it get there, snaps dry and sharp.",
      "For our house blend we stop the roast about ninety seconds after first crack — dark enough for chocolate and body, light enough to keep the fruit. Single origins get their own curve, adjusted cup by cup until the cup confirms what the smell promised.",
      "Then the beans rest. Three to five days minimum, degassing in valve-sealed bags. It is the least glamorous part of the job and the one that matters most. Coffee, like bread, needs to rest before it is worth serving.",
      "So next time your espresso tastes like toasted hazelnut, know that it took a sack of green beans, a stubborn old machine, and someone standing in the heat at 7am listening for a crack you can barely hear.",
    ],
  },
  {
    id: "five-minutes-v60",
    title: "Five Minutes at Home: The V60 Ritual",
    date: "28 November 2025",
    tag: "Brewing",
    readTime: "5 min read",
    excerpt:
      "You do not need a 5,000 MAD setup to make café-quality filter coffee. You need a scale, a timer, and five quiet minutes.",
    img: "https://images.pexels.com/photos/4820811/pexels-photo-4820811.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    content: [
      "The most common question at the counter is not about our beans — it is why filter coffee at home never tastes like the shop. The honest answer: water, grind and patience. The good news: all three are free or cheap to fix.",
      "Start with the water. If your tap water tastes like a swimming pool, your coffee will too. Filtered or bottled still water, around 93°C — boiled, then left to sit for a minute — changes everything.",
      "Second, the grind. Pre-ground coffee from the supermarket is ground for equipment that may not match yours. Coffee goes stale after grinding in days, not weeks. Ask us to grind for your device, or invest in a hand grinder; it is the single best upgrade in home coffee.",
      "The recipe we use for single origins on the bar is 15 grams of coffee to 250 grams of water. Rinse the paper filter, bloom with 45 grams of water for 40 seconds, then pour in slow circles until the scale reads 250. Total time: about two minutes and thirty seconds.",
      "If it tastes sour, grind finer. If it tastes bitter, grind coarser. That is 90% of home brewing. The other 10% is sitting down while it is hot — the part most of us forget.",
    ],
  },
  {
    id: "coffee-meets-zellige",
    title: "Coffee Meets Zellige: Designing Our Space",
    date: "10 November 2025",
    tag: "Behind the scenes",
    readTime: "3 min read",
    excerpt:
      "Old Rabat woodwork, hand-cut tiles and a forty-year-old roaster — how we built a coffee house that feels like both a medina and a modern café.",
    img: "https://images.pexels.com/photos/33683824/pexels-photo-33683824.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    content: [
      "When we found the space on Rue des Cedres Imaginaires, it was a dusty carpet shop with a collapsed mezzanine and the most beautiful cedar door either of us had ever seen. We signed the lease because of the door.",
      "The idea for Black & Brown was always the same: a place where our grandparents would feel at home and our friends would want to take photos. That meant honouring Moroccan craft — the zellige tiles behind the bar were cut by hand in Salé, the lanterns came from a flea market in Rabat's old town, and the long communal table is a rescued cedar door.",
      "The espresso machine, of course, is chrome and very new. That contrast is the whole concept: tradition and specialty coffee, side by side, neither one apologising for the other.",
      "Everything in the shop has a story, which is why it took us eight months to open a forty-seat café. Come by and ask about the wall of vintage spoons — every single one was donated by a customer.",
    ],
  },
];

const FAQ = [
  {
    q: "Do you really roast your own coffee?",
    a: "Yes — every Wednesday, in the back of the shop, on a drum roaster that is older than most of our customers. You can watch the roasts through the window by the bar, and bags of freshly roasted beans are on the shelf by Friday.",
  },
  {
    q: "Do you have plant-based milk options?",
    a: "Always. Oat, almond and soy are available for every drink at no extra charge. Our oat milk in particular foams beautifully for latte art.",
  },
  {
    q: "Can I work or study with a laptop?",
    a: "Absolutely. We have fast wifi, plenty of power outlets and a no-rush policy. Weekday mornings are quietest; weekend afternoons get lively, so come early if you need focus.",
  },
  {
    q: "Can I buy your beans to take home?",
    a: "Yes — 250g bags of the house blend and the rotating single origin are available at the counter and online prices match the shop. We grind them for your brew method if you ask.",
  },
  {
    q: "Are dogs welcome?",
    a: "Well-behaved dogs are welcome on the terrace, and water bowls are on us. Inside the roastery area we ask you to keep furry friends with you at the front.",
  },
  {
    q: "Do you take reservations or host private events?",
    a: "We do not take reservations for tables — just walk in. But the shop can be booked for private evenings, tastings and photo shoots. Email us at hello@blackandbrown.ma.",
  },
];
