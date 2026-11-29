export type Block =
  | { t: 'p'; x: string }
  | { t: 'h'; x: string }
  | { t: 'ul'; x: string[] }
  | { t: 'ol'; x: string[] }
  | { t: 'tip'; x: string };

export type Post = {
  slug: string;
  title: string;
  /** the tail of the title that gets the italic, coloured treatment */
  accent: string;
  category: string;
  excerpt: string;
  date: string; // YYYY-MM-DD
  mins: number;
  cover: 'ember' | 'saffron' | 'forest' | 'leaf';
  icon: 'cylinder' | 'flame' | 'shield' | 'pin';
  body: Block[];
};

/**
 * Starter articles written in County Gas's voice. Read them through, change anything that does not match how
 * your branches actually work (brands, exchange rules, phone numbers), then add your own below. Newest first.
 */
export const posts: Post[] = [
  {
    slug: 'which-cylinder-size',
    title: 'Which size cylinder is right for your kitchen?',
    accent: 'right for your kitchen?',
    category: 'Buying guide',
    excerpt: 'From a single burner to a restaurant line, here is how to match the cylinder to the way you actually cook.',
    date: '2026-11-24',
    mins: 4,
    cover: 'saffron',
    icon: 'cylinder',
    body: [
      { t: 'p', x: 'The best cylinder is the one that matches how you cook and how often you are happy to refill. Too small and you are back at the branch every few weeks. Too big and it is heavy to move and tied up with gas you are not using yet.' },
      { t: 'h', x: 'The four sizes, in plain words' },
      { t: 'ul', x: [
        '6 kg: one or two burners and a small household. Light enough to carry easily.',
        '13 kg: family cooking, and the right choice for most homes.',
        '22.5 kg: large families and small eateries that cook every day.',
        '50 kg: restaurants, hotels and institutions with serious daily demand.',
      ] },
      { t: 'h', x: 'Work out your own rate' },
      { t: 'p', x: 'Nobody cooks the same, so nobody’s cylinder lasts the same time. The easiest way to find your number is to write down the date you connect a full cylinder and the date it runs out. Do it once and you know how long a cylinder lasts in your kitchen, and which size fits.' },
      { t: 'tip', x: 'If you cook for a family every day, keep a second full cylinder at hand. Running out halfway through supper is the one thing a spare prevents.' },
      { t: 'h', x: 'Compare the price per kilo' },
      { t: 'p', x: 'Bigger cylinders often work out cheaper per kilo, but only if you will really use the gas. Our Products page lists the refill and new-cylinder price for every size, so you can compare before you order.' },
    ],
  },
  {
    slug: 'cylinder-exchange-step-by-step',
    title: 'Cylinder exchange, step by step',
    accent: 'step by step',
    category: 'How it works',
    excerpt: 'Empty in, full out. What to do before you hand over the old cylinder and what to check on the new one.',
    date: '2026-11-18',
    mins: 3,
    cover: 'forest',
    icon: 'cylinder',
    body: [
      { t: 'p', x: 'Exchanging a cylinder takes minutes once you know the routine. Here is the whole thing, from your kitchen to the moment the new one is connected.' },
      { t: 'ol', x: [
        'Turn off the burner and close the valve on the empty cylinder. Make sure there is no open flame nearby.',
        'Disconnect the regulator carefully. Take your time and do not force it.',
        'Carry the cylinder upright. Never roll it or drag it along the ground.',
        'Hand it over at the branch, or to our rider if you ordered delivery. Exchange is usually brand for brand, so tell us which brand you have and we will confirm what is in stock.',
        'Check the new cylinder before you accept it: the seal is intact, and there are no dents, heavy rust or hissing.',
        'Connect the regulator, open the valve slowly and do the soapy-water leak test before you cook.',
      ] },
      { t: 'tip', x: 'Stock can differ from branch to branch. A quick call before you travel saves a wasted trip.' },
    ],
  },
  {
    slug: 'soapy-water-leak-test',
    title: 'The 30-second leak test every new cylinder deserves',
    accent: 'leak test',
    category: 'Safety',
    excerpt: 'A cup of soapy water finds a leak that your nose might miss. Here is how to do it properly.',
    date: '2026-11-12',
    mins: 3,
    cover: 'ember',
    icon: 'shield',
    body: [
      { t: 'p', x: 'Every time you connect a cylinder, check the joint. It takes half a minute, costs nothing, and it is the best habit you can have around gas.' },
      { t: 'h', x: 'What you need' },
      { t: 'ul', x: ['A small bowl of water with a good squirt of dish soap', 'A brush or a cloth', 'The cylinder, connected, with every burner switched off'] },
      { t: 'h', x: 'How to do it' },
      { t: 'ol', x: [
        'Open the cylinder valve slowly.',
        'Brush the soapy water over the valve, the regulator joint and the hose connections.',
        'Watch for 20 to 30 seconds. Bubbles that grow or foam mean gas is escaping.',
        'If you see bubbles, close the valve at once, tighten the joint and test again. If it still bubbles, do not use it. Call your branch.',
      ] },
      { t: 'tip', x: 'Never test for a leak with a match, a lighter or any flame. Soapy water only.' },
    ],
  },
  {
    slug: 'smell-gas-do-this',
    title: 'Smell gas? Do this first.',
    accent: 'Do this first.',
    category: 'Safety',
    excerpt: 'LPG is deliberately given a strong smell so you notice it. Here is exactly what to do the moment you do.',
    date: '2026-11-06',
    mins: 3,
    cover: 'ember',
    icon: 'flame',
    body: [
      { t: 'p', x: 'LPG has no smell of its own, so a strong, rotten-egg style odour is added on purpose. If you smell it, treat it seriously and act calmly. Here is the order to do things in.' },
      { t: 'ol', x: [
        'No flames and no sparks. Do not light a match or a cooker, and do not flick light switches or plug in anything electrical.',
        'If you can reach it safely and immediately, close the cylinder valve.',
        'Open doors and windows, including ones near the floor. LPG is heavier than air and settles low.',
        'Get everyone out, children and pets first, and keep away from the area.',
        'Once you are outside, call your branch. If the smell is strong or you cannot stop the leak, call the emergency services on 999 or 112.',
        'Do not use the cooker again until the cylinder and connections have been checked.',
      ] },
      { t: 'tip', x: 'Save your nearest branch number in your phone today, before you ever need it.' },
    ],
  },
  {
    slug: 'where-to-keep-your-cylinder',
    title: 'Where to keep your cylinder (and where never to)',
    accent: '(and where never to)',
    category: 'Safety',
    excerpt: 'A few simple habits about where a cylinder sits make your kitchen a lot safer.',
    date: '2026-10-30',
    mins: 3,
    cover: 'leaf',
    icon: 'shield',
    body: [
      { t: 'h', x: 'Do' },
      { t: 'ul', x: [
        'Keep it upright on a firm, level, dry surface.',
        'Keep it in a well-ventilated spot, outside or near an open window or vent.',
        'Keep it away from heat, direct sun, and open flames.',
        'Raise it slightly off wet ground so the base does not rust.',
        'Keep children away from it, and keep the valve closed whenever you are not cooking.',
      ] },
      { t: 'h', x: 'Never' },
      { t: 'ul', x: [
        'Never lay a cylinder on its side or turn it upside down.',
        'Never store it in a basement or below ground level. Leaked gas is heavier than air and pools there.',
        'Never keep it in a sealed cupboard with no airflow.',
        'Never leave spare cylinders in a hot, closed car.',
      ] },
      { t: 'tip', x: 'Not sure about your setup? Ask the rider who delivers your gas. They see a lot of kitchens and are happy to give a quick opinion.' },
    ],
  },
  {
    slug: 'make-every-cylinder-last',
    title: 'Make every cylinder last longer',
    accent: 'last longer',
    category: 'Savings',
    excerpt: 'Small kitchen habits that quietly stretch a cylinder, from lids to soaking beans overnight.',
    date: '2026-10-22',
    mins: 4,
    cover: 'saffron',
    icon: 'flame',
    body: [
      { t: 'p', x: 'You do not need to cook less to use less gas. Most of the savings come from a handful of easy habits.' },
      { t: 'ul', x: [
        'Use a lid. A covered pot heats faster and holds its heat, so the flame can come down.',
        'Match the pot to the burner. A flame licking up the sides of a small pot is gas going to waste.',
        'Soak beans, lentils and other pulses overnight. They cook in a fraction of the time.',
        'Use a pressure cooker for long-cooking dishes. It cuts the time on the flame.',
        'Turn the flame low once the pot boils. It stays at a boil on much less.',
        'Chop and prepare everything before you light the burner, not after.',
        'Watch the colour of the flame. It should burn mostly blue. A lazy yellow or orange flame usually means the burner needs cleaning.',
        'Close the cylinder valve when you are done, and test your joints now and then. A slow leak is the most expensive way to lose gas.',
      ] },
      { t: 'tip', x: 'Want to see the difference? Note the date you connect a cylinder and the date it runs out, make a few of these changes, and compare the next one.' },
    ],
  },
];

export const postBySlug = (slug: string | undefined) => posts.find((p) => p.slug === slug);
export const postDate = (iso: string) => new Date(iso + 'T12:00:00').toLocaleDateString('en-KE', { day: 'numeric', month: 'long', year: 'numeric' });
