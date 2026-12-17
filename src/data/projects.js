/**
 * src/data/projects.js
 *
 * Single source of truth for the portfolio showcase.
 * Add / edit a project by editing one object in this array.
 *
 * Schema
 *   id        unique slug (used for keys + anchors)
 *   name      display name
 *   tagline   one-line hook
 *   cta       action label for the card button ("Open the app", "See the build", ...)
 *   category  short grouping label ("GIS Platform", "AI Product", ...)
 *   status    'Live' | 'In progress' | 'Open source' | 'Open source (DIY kit)'
 *   accent    hex color used for the panel glow / tags
 *   featured  show large in the showcase flow
 *   stack     primary technologies
 *   tags      short capability chips
 *   links     { live?, github?, repos?: [{ label, url, private? }] }
 *   images    screenshot filenames in src/assets/screenshots (first = card image)
 *   logo      optional brand logo filename in src/assets/screenshots (mini card mark)
 *   summary   short paragraph for the detail view
 *   highlights[] impressive uses ("what it does that's hard")
 *   why       reasons for building it
 *   metrics[] { label, value } small proof points
 */

export const projects = [
  {
    id: 'pha',
    name: 'Public Hunting Atlas',
    tagline: 'Every acre of public land in America, mapped and offline-ready.',
    cta: 'Explore the atlas',
    category: 'Cross-platform GIS Platform',
    status: 'In progress',
    accent: '#3ddc97',
    featured: true,
    stack: ['.NET 8', 'Azure Functions', 'React Native', 'Cloudflare R2', 'ArcGIS / GeoJSON'],
    tags: ['GIS', 'Serverless', 'Mobile', 'Data pipeline', 'Ballistics'],
    links: {
      live: 'https://pha.paintbrushoutdoors.com/',
      // github hidden for now (private repo)
      // github: 'https://github.com/tylerhadx-github/PHA',
    },
    images: ['pha.png', 'pha-mobile-maps.png', 'pha-mobile-offline.png', 'pha-mobile-ballistics.png'],
    summary:
      'A nationwide public-land hunting atlas built as a true cross-platform product: a .NET 8 Azure Functions backend continuously harvests 300+ government GIS feature-service layers across all 50 states, normalizes them, and serves them to a React Native mobile app that works in the field with no signal. It even bundles a built-in ballistics calculator so hunters can plan boundaries and dial in their shot from one app.',
    highlights: [
      'Automated "LayerHarvester" pulls 303+ public-land feature-service layers from state and federal GIS servers, with batch processing so huge harvests never time out.',
      'Resilient ingestion: layers can be flagged to skip, batches recover independently, and every run writes an auditable harvest log.',
      'Processed layers are stored in Cloudflare R2 and served as compact GeoJSON for fast, offline-capable maps.',
      'onX-style export so hunters can take boundaries into the apps and GPS units they already use.',
      'Built-in ballistics calculator for dialing in trajectory and drop right alongside the map - no second app required.',
      'One data backend powering both web and a native mobile experience.',
    ],
    why:
      'Public-land boundary data is scattered across hundreds of inconsistent government servers and is useless without signal in the backcountry. We built PHA to unify all of it into one reliable, offline-first atlas so hunters always know exactly where they can legally hunt.',
    metrics: [
      { label: 'Layers harvested', value: '303+' },
      { label: 'States covered', value: '50' },
      { label: 'Platforms', value: 'Web + iOS/Android' },
    ],
  },
  {
    id: 'fishsd',
    name: 'SD Fish AI',
    tagline: 'Fishing research & e-scouting for South Dakota waters - find your spot before you arrive.',
    cta: 'Meet the AI',
    category: 'AI Product',
    status: 'Live',
    accent: '#5ab0ff',
    featured: true,
    stack: ['Vue', 'LLM / RAG', 'Auth', 'Cloud API'],
    tags: ['Research', 'E-Scouting', 'AI chat', 'Scout your water', 'Compare lakes'],
    links: {
      live: 'https://fish.paintbrushoutdoors.com/',
    },
    images: ['fishsd.png', 'fishsd-map.png'],
    summary:
      'SD Fish AI is a fishing research and e-scouting assistant for South Dakota waters. Chat with an AI grounded in real lake and species data, research access and patterns, save your findings, and compare bodies of water side by side - so you scout and find your spot before you ever arrive.',
    highlights: [
      'Natural-language chat grounded in regional fishing and water data instead of generic answers.',
      'Saved research so anglers build a personal knowledge base over time.',
      'Side-by-side water comparisons to plan where to actually go.',
      'Free account system gating chat, history, and comparisons.',
    ],
    why:
      'Fishing knowledge is locked in forums, PDFs, and local memory. We built SD Fish AI to turn that scattered information into a single assistant that answers "where and how should I fish this weekend?" in seconds.',
    metrics: [
      { label: 'Focus', value: 'SD waters' },
      { label: 'Core', value: 'Chat + compare' },
    ],
  },
  {
    id: 'sdhunt',
    name: 'Paintbrush Hunt AI',
    tagline: 'Hunt unit, draw, harvest, and deadline research for South Dakota and Wyoming deer, elk, and antelope.',
    cta: 'Plan a hunt',
    category: 'AI Product',
    status: 'Live',
    accent: '#ffb454',
    featured: true,
    stack: ['Vue', 'LLM / RAG', 'Stats engine', 'Auth'],
    tags: ['Research', 'E-Scouting', 'AI strategy', 'Draw odds', 'South Dakota unit rankings'],
    links: {
      live: 'https://research.paintbrushoutdoors.com/',
    },
    images: ['sdhunt.png', 'sdhunt-map.png'],
    summary:
      'Paintbrush Hunt AI researches hunting units, draw odds, harvest success, seasons, and application deadlines from official state data. Coverage now includes South Dakota and Wyoming deer, elk, and antelope. Rankings stay on for South Dakota. Wyoming ranking stays off.',
    highlights: [
      'South Dakota unit rankings that distill messy regulation and harvest data into a clear shortlist. Wyoming ranking stays off.',
      'Draw-odds statistics so hunters apply with realistic expectations.',
      'AI-generated, personalized hunt strategy based on the hunter\'s preferences.',
      'Account-gated tooling for saved strategies and South Dakota rankings.',
    ],
    why:
      'Hunt planning is a research job of spreadsheets and regulation PDFs. Paintbrush Hunt AI lets a hunter compare units, draw odds, harvest history, and deadlines for South Dakota and Wyoming deer, elk, and antelope without becoming a part-time statistician.',
    metrics: [
      { label: 'Outputs', value: 'SD rankings + odds' },
      { label: 'Personalized', value: 'AI strategy' },
    ],
  },
  {
    id: 'gear-vault',
    name: 'Gear Vault',
    tagline: 'Your gear, its weight, and the rifles and cameras on your account.',
    cta: 'Open Gear Vault',
    category: 'Hunting gear',
    status: 'Beta',
    accent: '#3ddc97',
    featured: true,
    stack: ['Vue', 'Paintbrush ID', 'Azure Static Web Apps'],
    tags: ['Gear catalog', 'Pack weight', 'Rifles', 'Ammo', 'Trail cameras'],
    links: {
      live: 'https://vault.paintbrushoutdoors.com/',
    },
    images: [],
    summary:
      'Gear Vault is a personal catalog for the gear you pack. Record a name, a category, a weight, and how many you own, then build a pack list and see the total. Rifles, ammo, and trail cameras already on your Paintbrush account show up beside that list.',
    highlights: [
      'A catalog of named gear with category, weight in grams, and quantity.',
      'Pack lists for a backpack, a day, base camp, or a stock pile, with a known total weight.',
      'Rifles, ammo, and trail cameras from the same Paintbrush account, listed with the rest of the gear.',
    ],
    why:
      'Pack lists live in notes apps and the rifles live in another login. Gear Vault keeps the weight list and the gear already on the account in one place.',
    metrics: [
      { label: 'Catalog', value: 'Name, weight, count' },
      { label: 'Packs', value: 'Known total' },
    ],
  },
  {
    id: 'hunt-planning',
    name: 'Hunt Planning',
    tagline: 'Several hunts. One shared plan for the people going.',
    cta: 'Open Hunt Planning',
    category: 'Hunt planning',
    status: 'Beta',
    accent: '#7c5cff',
    featured: true,
    stack: ['Vue', 'Paintbrush ID', 'Azure Static Web Apps'],
    tags: ['Shared plans', 'Calendar', 'Playbook', 'Logistics'],
    links: {
      live: 'https://planning.paintbrushoutdoors.com/',
    },
    images: [],
    summary:
      'Hunt Planning keeps each hunt private to the people on it. A plan holds the dates, who is invited, the vehicle, a recorded cost split, supplies, how everyone gets there, where they sleep, and the plays the party will run.',
    highlights: [
      'Separate plans for separate hunts, shared with one invited person at a time.',
      'A calendar of dates and commitments, with overlaps called out.',
      'Drive time, pickup, hike-in, sleeping spots, meals, and a written playbook with a group fitness limit.',
    ],
    why:
      'A season is more than one hunt, and the details are scattered across texts. Hunt Planning puts the people, the dates, and the trip on one plan.',
    metrics: [
      { label: 'Plans', value: 'Private to the party' },
      { label: 'Calendar', value: 'Dates + conflicts' },
    ],
  },
  {
    id: 'traileye',
    name: 'TrailEye',
    tagline: 'Trail-camera photos, tagged, and ready to search.',
    cta: 'Open TrailEye',
    category: 'Trail cameras',
    status: 'Live',
    accent: '#3ddc97',
    featured: true,
    stack: ['Vue', 'Paintbrush ID', 'Azure Static Web Apps'],
    tags: ['Trail cameras', 'Species tags', 'Gallery', 'Camera map'],
    links: {
      live: 'https://traileye.paintbrushoutdoors.com/',
    },
    images: [],
    summary:
      'TrailEye turns a season of trail-camera photos into a searchable library. Photos are tagged for species and activity, then filtered by tag, camera, and time of day. Camera locations sit on a map.',
    highlights: [
      'Upload a card dump and the gallery tags each frame.',
      'Filter by species tag, camera, and time of day, and star the keepers.',
      'Plot camera locations and walk a location’s captures from the map.',
    ],
    why:
      'A season of trail cameras is mostly empty frames. TrailEye keeps the photos, the tags, and the camera locations in one library.',
    metrics: [
      { label: 'Library', value: 'Tagged photos' },
      { label: 'Map', value: 'Camera locations' },
    ],
  },
  {
    id: 'midwestgundealer',
    name: 'Midwest Gun Deals',
    tagline: 'A full marketplace, compliance engine, and ad platform in one app.',
    cta: 'Pull the trigger',
    category: 'Full-stack Marketplace',
    status: 'Live',
    accent: '#ff5d73',
    featured: false,
    logo: 'logo-midwestgundealer.png',
    stack: ['Vue 3', 'TypeScript', 'Vuetify', 'Vuex', 'Azure SWA', '.NET Functions'],
    tags: ['Marketplace', 'Full-stack', 'Compliance', 'Tested'],
    links: {
      live: 'https://midwestgundeals.com/',
    },
    images: ['midwestgundealer.png'],
    summary:
      'A used-firearms marketplace with the depth of a real product: listings with images, distance-aware search and filtering, saved and reported listings, admin market research, an ad manager, user roles, notifications, and a legally-gated raffle ("Waffles") system. Backed by Azure Static Web Apps + .NET Functions and covered by Playwright and Vitest tests.',
    highlights: [
      'Distance-based search and filtering using ZIP-code geodata, plus multi-tag and price filters.',
      '"Waffles" raffle system with South Dakota Secretary-of-State compliance gating enforced on both the client and the server, including a 30-day rule and admin verification.',
      'Admin tooling: market research dashboards, ad manager, reported-listing moderation, and role management.',
      'Real test coverage with Vitest unit tests and Playwright end-to-end tests, plus a .NET API test suite.',
      'Production hosting on Azure Static Web Apps with an integrated Functions API and auth.',
    ],
    why:
      'Local firearms buying and selling happens on clunky forums with no trust, search, or legal guardrails. We built Midwest Gun Deals to be a modern, compliant marketplace that treats regulation as a first-class feature instead of an afterthought.',
    metrics: [
      { label: 'Surface', value: 'Marketplace + admin' },
      { label: 'Compliance', value: 'SD SOS gated' },
      { label: 'Quality', value: 'Unit + E2E tests' },
    ],
  },
  {
    id: 'loratext',
    name: 'LoRa Texting',
    tagline: 'Off-grid encrypted messaging over a peer-to-peer LoRa mesh - hardware, firmware, and app you build yourself.',
    cta: 'See the build',
    category: 'Hardware + IoT',
    status: 'Open source (DIY kit)',
    accent: '#7c5cff',
    featured: true,
    stack: ['Vue PWA', 'Web Bluetooth', 'Arduino / C++', 'Custom PCB', 'LoRa mesh'],
    tags: ['IoT', 'Mesh network', 'Embedded', 'PCB', 'PWA', 'Web Bluetooth'],
    links: {
      live: 'https://lora.paintbrushoutdoors.com/',
      // github + repos hidden for now (private repos)
      // github: 'https://github.com/tylerhadx-github/LoraText',
      // repos: [
      //   { label: 'LoraText (Vue PWA)', url: 'https://github.com/tylerhadx-github/LoraText' },
      //   { label: 'LoraArduinoSketch (firmware)', url: 'https://github.com/tylerhadx-github/LoraText', private: true },
      //   { label: 'LoraBoardPCB (hardware)', url: 'https://github.com/tylerhadx-github/LoraText', private: true },
      // ],
    },
    images: ['loratext.png'],
    summary:
      'A complete off-grid texting system that spans the entire stack: a custom PCB, Arduino/C++ firmware driving a LoRa radio, and a Vue progressive web app that pairs over Web Bluetooth. Devices form a peer-to-peer mesh that relays messages node-to-node - no tower, no cell service - and can share live location on a map. Built as a DIY project and open-sourced so anyone can build and run their own nodes.',
    highlights: [
      'Peer-to-peer LoRa mesh: nodes relay messages for each other to extend range with no central tower or internet.',
      'End-to-end ownership: custom PCB (LoraBoardPCB) + C++ firmware (LoraArduinoSketch) + Vue PWA (LoraText) + a 3D-printed enclosure.',
      'Pairs phone to radio over Web Bluetooth - no app store, just a PWA.',
      'Pre-shared-key encryption for private messaging completely off the grid.',
      'Background notifications, live location sharing, and an on-map view for groups in the field.',
      'Packaged as a DIY build (Tinkercad / Thingiverse models) so the community can make their own nodes.',
    ],
    why:
      'When you are deep in the backcountry there is no signal, and existing off-grid radios are closed and expensive. We built the whole stack - board, firmware, and app - as a DIY project so a small group can mesh together and text and share location anywhere, and so we could open-source it for other makers to build.',
    metrics: [
      { label: 'Network', value: 'P2P mesh' },
      { label: 'Range', value: 'Off-grid LoRa' },
      { label: 'Install', value: 'PWA, no app store' },
    ],
  },
  {
    id: 'titlex',
    name: 'TitleX Archery',
    tagline: 'A bowhunter-built DTC arrow brand with a real storefront and a loyal following.',
    cta: 'Shop the brand',
    category: 'E-commerce / Shopify',
    status: 'Live',
    accent: '#3ddc97',
    featured: false,
    stack: ['Shopify', 'Liquid', 'Theme customization', 'CRO'],
    tags: ['E-commerce', 'Shopify', 'Brand'],
    links: {
      live: 'https://titlexarchery.com/',
    },
    images: ['titlex.png'],
    logo: 'logo-titlex.png',
    summary:
      'A direct-to-consumer archery brand selling premium carbon arrows and accessories, from product line-up to storefront. Built and customized on Shopify with a focus on conversion and a strong, consistent brand voice.',
    highlights: [
      'Full product catalog: title-grade .001 straightness carbon arrows, stabilizers, peep sights, grip tape, wraps, and apparel.',
      'Customized Shopify storefront with merchandising, collections, and promotions.',
      'Earned a 4.99-star rating across 100+ verified reviews.',
      '"Bowhunter built" brand identity carried consistently across the store.',
    ],
    why:
      'We wanted to ship a real product business, not just software - sourcing premium arrows and building the brand and storefront that sells them. TitleX is proof we can take something from idea to revenue.',
    metrics: [
      { label: 'Rating', value: '4.99 stars' },
      { label: 'Reviews', value: '105+' },
      { label: 'Channel', value: 'DTC Shopify' },
    ],
  },
  {
    id: 'nockscore',
    name: 'NockScore',
    tagline: 'Tournament-grade archery scoring.',
    cta: 'Open the app',
    category: 'Web App',
    status: 'Live',
    accent: '#5ab0ff',
    featured: false,
    stack: ['Vue', 'PWA', 'Kiosk mode'],
    tags: ['Web app', 'Scoring', 'Kiosk'],
    links: {
      live: 'https://nockscore.com/',
    },
    images: ['nockscore.png'],
    logo: 'logo-nockscore.png',
    summary:
      'A digital archery scorekeeping app designed to run as a kiosk, replacing paper scorecards for target and 3D shoots with fast, error-proof entry.',
    highlights: [
      'Kiosk-first interface for quick, low-friction score entry at the line.',
      'Purpose-built for archery scoring formats instead of generic spreadsheets.',
      'Web-based, so any tablet or screen becomes a scoring station.',
    ],
    why:
      'Paper scorecards are slow, error-prone, and a pain to tally. We built NockScore to make scoring an archery shoot as simple as tapping a screen.',
    metrics: [
      { label: 'Mode', value: 'Kiosk' },
      { label: 'For', value: 'Target + 3D' },
    ],
  },
  {
    id: 'bhmtnlion',
    name: 'Black Hills Mountain Lion',
    tagline: 'Years of harvest data turned into an interactive hunting map.',
    cta: 'Explore the map',
    category: 'Data Visualization / Mapping',
    status: 'Live',
    accent: '#ffb454',
    featured: false,
    logo: 'logo-bhmtnlion.png',
    stack: ['Vue 3', 'Vite', 'ArcGIS / GeoJSON', 'Azure SWA'],
    tags: ['Mapping', 'Data viz', 'GIS'],
    links: {
      live: 'https://bhmtnlion.paintbrushoutdoors.com/',
    },
    images: ['bhmtnlion.jpg', 'bhmtnlion-mobile.jpg'],
    summary:
      'An interactive map that visualizes South Dakota GFP mountain lion harvest data alongside terrain context - harvest locations, multi-year heatmaps, snow depth, roads, and mines - with onX export for the field.',
    highlights: [
      'Harvest-location heatmaps spanning multiple seasons (2012-2017) to reveal patterns.',
      'Layered context: snow depth charts, road maps, and mines toggled on demand.',
      'onX export so insights move from the browser into a hunter\'s GPS workflow.',
      'Cached data for fast, reliable loads on a static host.',
    ],
    why:
      'Public harvest data exists but is locked in tables nobody reads. We built this to turn it into a map that actually helps plan a hunt and understand where lions move.',
    metrics: [
      { label: 'Seasons', value: '2012-2017' },
      { label: 'Output', value: 'Heatmap + export' },
    ],
  },
  {
    id: 'diykestrel',
    name: 'Kestrel',
    tagline: 'A handheld weather meter you build yourself - hardware plus app.',
    cta: 'See the build',
    category: 'Hardware + IoT',
    status: 'Open source',
    accent: '#3ddc97',
    featured: true,
    stack: ['Vue', 'JavaScript', '3D-printed hardware', 'Sensors'],
    tags: ['DIY', 'IoT', 'Hardware', 'PWA'],
    links: {
      live: 'https://kestrel.paintbrushoutdoors.com/',
      // github hidden for now (private repo)
      // github: 'https://github.com/tylerhadx-github/DIYKestrel',
    },
    images: ['diykestrel.png'],
    summary:
      'An open-source, DIY take on a handheld weather meter: a Vue app paired with 3D-printed hardware that brings Kestrel-style wind and weather readings to anyone willing to build it.',
    highlights: [
      'Vue front-end paired with affordable, 3D-printable hardware.',
      'Open source so makers can build their own weather meter for a fraction of the cost.',
      'Hosted free on GitHub Pages with a live demo.',
    ],
    why:
      'Commercial wind meters are expensive for what they are. We built Kestrel to prove you can pair simple hardware with a clean web app and get the same data for far less - and share it openly.',
    metrics: [
      { label: 'Cost', value: 'DIY / low' },
      { label: 'License', value: 'Open source' },
    ],
  },
  {
    id: 'fishsd-app',
    name: 'FishSD',
    tagline: 'South Dakota fishing regs, routes, and species - in your pocket, on the water.',
    cta: 'Get the app',
    category: 'Mobile App',
    status: 'Live',
    accent: '#2dd4bf',
    featured: true,
    logo: 'logo-fishsd.png',
    stack: ['Android', 'Offline data', 'GPS & route tracking', 'Mapping'],
    tags: ['Mobile', 'Fishing', 'Offline', 'GPS'],
    links: {
      live: 'https://play.google.com/store/apps/details?id=com.fishsd&hl=en_US',
      // iOS build is being republished - shows as a disabled App Store button.
      // To re-enable: set url to the App Store listing and remove `disabled`.
      ios: { url: '', disabled: true },
      // github hidden for now (private repo)
      // github: 'https://github.com/KryptoBeard/FishSD',
    },
    images: ['fishsd-app-map.png', 'fishsd-app-species.png', 'fishsd-app-regs.png', 'fishsd-app-settings.png'],
    summary:
      'A published Android app for South Dakota anglers: tap any body of water to see its specific regulations and the species it holds, save and re-open fishing routes with automatic distance, track points like fish, boats, and markers, and read depth maps on major waters.',
    highlights: [
      'Water-specific fishing regulations - tap a body of water to see its rules and fish.',
      'Route saving with automatic distance calculation, so you can return to a run later.',
      'Point tracking for fish, boats, and area markers out on the water.',
      'Species finder: look up which waters hold a specific species.',
      'Depth maps on main bodies of water.',
    ],
    why:
      'Fishing regulations and water knowledge are scattered and easy to get wrong. We built FishSD so an angler can pull up the rules, species, and depth for the water in front of them - right from their phone, on the bank.',
    metrics: [
      { label: 'Platform', value: 'Android' },
      { label: 'Focus', value: 'SD waters' },
      { label: 'On-water', value: 'Routes + points' },
    ],
  },
  {
    id: 'dakotatrophy',
    name: 'Dakota Trophy Adventures',
    tagline: 'A trophy outfitter\'s site that turns big-country hunts into booked adventures.',
    cta: 'Book the hunt',
    category: 'Marketing Site',
    status: 'Live',
    accent: '#6fae5a',
    featured: false,
    logo: 'logo-dakotatrophy.png',
    stack: ['Web design', 'Responsive site', 'Booking / lead funnel', 'SEO'],
    tags: ['Marketing', 'Outdoors', 'Client work'],
    links: {
      live: 'https://dakotatrophyadventures.com/',
    },
    images: ['dakotatrophy.png'],
    summary:
      'A marketing site for a family-owned Western South Dakota hunting outfitter running trophy hunts across 140,000 acres since 1965. It leads with big trophy-country imagery and funnels visitors toward booking a guided hunt, with sections for the gallery, hunts offered, taxidermy, reviews, location, and the Trask Ranch.',
    highlights: [
      'Bold hero with trophy imagery and a clear "Book your adventure" call to action.',
      'Trust-building "Why choose us" story - 60+ years, family-run, base camp, trophy quality.',
      'Dedicated pages for hunts, gallery, taxidermy, reviews, location, and Trask Ranch.',
      'Designed to turn browsing hunters into booked trips.',
    ],
    why:
      'A great outfitter was leaning on word of mouth. We built a site that shows off the country and the trophies and makes booking a guided hunt the obvious next step.',
    metrics: [
      { label: 'Established', value: '1965' },
      { label: 'Acreage', value: '140,000+' },
      { label: 'Region', value: 'W. South Dakota' },
    ],
  },
]

export default projects
