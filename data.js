/**
 * Handiva — Curated Indian Regional Handicrafts Dataset
 * 100% offline-ready, culturally authentic, covering all 6 regions of India.
 */

window.HANDIVA_REGIONS = [
  {
    id: 'north',
    name: 'North',
    label: 'North India',
    states: 'Jammu & Kashmir, Uttar Pradesh, Himachal Pradesh',
    tagline: 'Royal looms, fine embroidery & heirloom zari',
    accent: '#B84A2D',
    description: 'Shaped by Himalayan valleys and historic river towns like Varanasi and Srinagar, northern crafts celebrate extraordinary delicacy in silk, wool, and metallic thread.'
  },
  {
    id: 'west',
    name: 'West',
    label: 'West India',
    states: 'Rajasthan, Gujarat, Maharashtra',
    tagline: 'Quartz pottery, mineral dyes & sunlit block prints',
    accent: '#1F4E5F',
    description: 'Across desert courtyards and coastal salt flats, western India turns natural indigo, madder root, quartz stone, and mirrors into vivid, enduring color.'
  },
  {
    id: 'south',
    name: 'South',
    label: 'South India',
    states: 'Tamil Nadu, Karnataka, Kerala, Andhra Pradesh',
    tagline: 'Temple silks, silver-inlaid metal & lacquered wood',
    accent: '#2D6A4F',
    description: 'Rooted in temple architecture, classical music, and Deccan court traditions, southern crafts balance architectural boldness with playful precision.'
  },
  {
    id: 'east',
    name: 'East',
    label: 'East India',
    states: 'Bihar, West Bengal, Odisha',
    tagline: 'Storytelling paintings & warm river-clay sculpture',
    accent: '#A44A3F',
    description: 'Eastern India is rich in ritual art — from courtyard wall paintings passed between women in Mithila to terracotta horses sculpted for village shrines.'
  },
  {
    id: 'central',
    name: 'Central',
    label: 'Central India',
    states: 'Chhattisgarh, Madhya Pradesh',
    tagline: 'Ancient lost-wax brass & forest folk expression',
    accent: '#9C6615',
    description: 'Home to some of the world’s oldest unbroken casting lineages, central Indian clusters work with beeswax, river silt, and reclaimed brass in open kilns.'
  },
  {
    id: 'northeast',
    name: 'Northeast',
    label: 'Northeast India',
    states: 'Assam, Tripura, Manipur, Nagaland',
    tagline: 'Golden wild silk & architectural bamboo weaving',
    accent: '#4A6B53',
    description: 'Surrounded by misty hills and rainforest groves, northeastern artisans weave Assam’s luminous golden Muga silk and remarkably strong everyday bamboo vessels.'
  }
];

window.HANDIVA_CATEGORIES = [
  { id: 'all', label: 'All Crafts', icon: '✦' },
  { id: 'pottery', label: 'Pottery', icon: '🏺' },
  { id: 'textiles', label: 'Textiles', icon: '🧵' },
  { id: 'woodwork', label: 'Woodwork', icon: '🪆' },
  { id: 'painting', label: 'Paintings', icon: '🎨' },
  { id: 'jewellery', label: 'Jewellery', icon: '💎' },
  { id: 'metalwork', label: 'Metal Crafts', icon: '🪔' },
  { id: 'bamboo', label: 'Bamboo', icon: '🧺' }
];

window.HANDIVA_POPULAR_IDS = [
  'banarasi-silk',
  'jaipur-blue-pottery',
  'madhubani-painting',
  'channapatna-toys',
  'kashmiri-pashmina'
];

window.HANDIVA_FEATURED_PRODUCTS = [
  {
    id: 'prod-banarasi-stole',
    craftId: 'banarasi-silk',
    name: 'Handloom Banarasi Zari Stole',
    artisan: 'Varanasi Loom Collective',
    state: 'Uttar Pradesh',
    price: '₹4,800',
    rating: '4.9',
    tag: 'Bestseller',
    category: 'textiles',
    image: 'assets/banarasi.jpg',
    fallbackGradient: 'linear-gradient(135deg, #7B1E28 0%, #B84A2D 55%, #C6922D 100%)'
  },
  {
    id: 'prod-blue-pottery-vase',
    craftId: 'jaipur-blue-pottery',
    name: 'Cobalt Floral Quartz Vase Pair',
    artisan: 'Kot Jewar Pottery Studio',
    state: 'Rajasthan',
    price: '₹1,650',
    rating: '4.8',
    tag: 'GI Craft',
    category: 'pottery',
    image: 'assets/blue-pottery.jpg',
    fallbackGradient: 'linear-gradient(135deg, #1B4965 0%, #2C7DA0 55%, #E7F0F4 100%)'
  },
  {
    id: 'prod-dhokra-lamp',
    craftId: 'dhokra-brass',
    name: 'Lost-Wax Dhokra Deer Oil Lamp',
    artisan: 'Bastar Shilpkar Guild',
    state: 'Chhattisgarh',
    price: '₹2,200',
    rating: '4.9',
    tag: 'One of a Kind',
    category: 'metalwork',
    image: 'assets/dhokra.jpg',
    fallbackGradient: 'linear-gradient(135deg, #4F3A1D 0%, #8C6226 55%, #D9B467 100%)'
  },
  {
    id: 'prod-channapatna-set',
    craftId: 'channapatna-toys',
    name: 'Natural Lac Wooden Toy Set',
    artisan: 'Toy Town Artisans',
    state: 'Karnataka',
    price: '₹890',
    rating: '4.8',
    tag: 'Eco Safe',
    category: 'woodwork',
    image: 'assets/channapatna.jpg',
    fallbackGradient: 'linear-gradient(135deg, #B84A2D 0%, #D98A2B 55%, #3B7A57 100%)'
  },
  {
    id: 'prod-ajrakh-dupatta',
    craftId: 'kutch-ajrakh',
    name: 'Indigo & Madder Ajrakh Stole',
    artisan: 'Ajrakhpur Khatri Printers',
    state: 'Gujarat',
    price: '₹2,450',
    rating: '4.9',
    tag: 'Natural Dye',
    category: 'textiles',
    image: 'assets/ajrakh.jpg',
    fallbackGradient: 'linear-gradient(135deg, #1B3B5F 0%, #8E3B2E 58%, #E6D3BC 100%)'
  },
  {
    id: 'prod-madhubani-print',
    craftId: 'madhubani-painting',
    name: 'Mithila Peacock & Lotus Artwork',
    artisan: 'Jitwarpur Folk Artists',
    state: 'Bihar',
    price: '₹1,950',
    rating: '4.9',
    tag: 'Hand-Painted',
    category: 'painting',
    image: 'assets/madhubani.jpg',
    fallbackGradient: 'linear-gradient(135deg, #8A2D1E 0%, #D49A2A 55%, #2D5A43 100%)'
  }
];

window.HANDIVA_CRAFTS = [
  {
    id: 'banarasi-silk',
    name: 'Banarasi Silk Brocade',
    subtitle: 'Handloom mulberry silk woven with gold & silver zari',
    category: 'textiles',
    categoryLabel: 'Textiles',
    region: 'north',
    regionLabel: 'North India',
    state: 'Uttar Pradesh',
    cluster: 'Varanasi',
    giTag: true,
    giYear: '2009',
    featured: true,
    image: 'assets/banarasi.jpg',
    fallbackGradient: 'linear-gradient(135deg, #7B1E28 0%, #B84A2D 55%, #C6922D 100%)',
    materials: 'Mulberry silk & zari metallic thread',
    craftTime: '15 days – 6 months',
    priceRange: '₹6,000 – ₹65,000+',
    motifs: ['Kairi (Paisley)', 'Shikargah (Flora)', 'Jali Lattice', 'Mina Enamel Dots'],
    story: 'Woven along the narrow lanes of Varanasi for centuries, Banarasi brocade evolved from a confluence of ancient Indian silk weaving and Mughal floral ornament. Each motif is plotted on graph cards called naksha before being interlaced weft-by-weft on a pit loom.',
    history: 'Flourishing since the 16th century under Mughal patronage alongside centuries-old Kashi weaving guilds, Banarasi brocades blended Persian floral symmetry with Indian silk mastery along the Ganga.',
    tradition: 'Patterns are still drawn by hand onto naksha graph cards and woven synchronously by two artisans on wooden pit looms inside family karkhanas in Varanasi’s old quarters.',
    culturalImportance: 'A cherished heirloom in Indian weddings and sacred ceremonies, Banarasi silk symbolizes prosperity, blessing, and the centuries-old coexistence of Ganga–Jamuni craft traditions in Varanasi.',
    process: [
      { title: 'Naksha Patterning', detail: 'Master designers sketch floral vines and perforate Jacquard cards to guide each warp lift.' },
      { title: 'Yarn Dyeing & Twisting', detail: 'Raw mulberry silk is degummed, dyed in luminous jewel tones, and twisted for strength.' },
      { title: 'Pit-Loom Weaving', detail: 'Two weavers coordinate shuttle throws to raise rich gold or silver zari brocade patterns.' },
      { title: 'Finishing & Pressing', detail: 'Loose floats are hand-trimmed and the silk is gently calendared for its signature sheen.' }
    ],
    authenticity: 'Inspect the reverse side: true handloom Banarasi shows tidy floating threads between motifs rather than a uniform grid. Slight organic variations in the border repeat signal human hands.',
    care: 'Dry clean only. Refold every 4–6 months in unbleached muslin cloth so zari folds do not crease or oxidize. Avoid spraying perfume directly on metallic threads.',
    artisanNote: 'Over 40,000 weaver households in Varanasi and nearby Mubarakpur sustain this living heritage across multi-generational karkhanas.',
    artisanProfile: {
      community: 'Varanasi Karigars & Bunkar Guilds',
      experience: '15–40+ years of apprenticeship',
      tools: 'Wooden pit loom, naksha graph cards, bamboo & brass shuttles',
      skills: ['Naksha Patterning', 'Pit-Loom Weaving', 'Zari Interlacing', 'Silk Degumming'],
      howCreated: 'Master designers plot floral geometry on perforated cards while two weavers coordinate shuttle throws in rhythm to lift gold zari threads across silk warps.'
    }
  },
  {
    id: 'kashmiri-pashmina',
    name: 'Kashmiri Pashmina',
    subtitle: 'Featherlight Changthangi wool with Sozni needlework',
    category: 'textiles',
    categoryLabel: 'Textiles',
    region: 'north',
    regionLabel: 'North India',
    state: 'Jammu & Kashmir',
    cluster: 'Srinagar',
    giTag: true,
    giYear: '2008',
    featured: false,
    image: 'assets/pashmina.jpg',
    fallbackGradient: 'linear-gradient(135deg, #3D5266 0%, #8C735B 60%, #D7B47B 100%)',
    materials: 'Changthangi goat down (12–16 microns)',
    craftTime: '3 weeks – 14 months',
    priceRange: '₹8,500 – ₹1,20,000+',
    motifs: ['Badam (Almond Paisley)', 'Chinar Leaf', 'Hashiya Border', 'Jaal All-Over'],
    story: 'Collected each spring as Changthangi goats naturally shed their winter undercoat across high-altitude Ladakh, Pashmina fibers are hand-spun on wooden yender wheels in Srinagar before being woven and embroidered with fine Sozni stitches.',
    history: 'Documented as early as the 15th century under ruler Zain-ul-Abidin, Kashmiri Pashmina evolved from nomadic Ladakh wool trade into prized shawls celebrated across Mughal, Persian, and European courts.',
    tradition: 'Five specialized hereditary communities collaborate on one shawl — herders, hand-spinners on wooden yender wheels, natural dyers, loom weavers, and Sozni needlework masters.',
    culturalImportance: 'Long regarded as a symbol of Himalayan grace and royal patronage, Pashmina supports pastoral Ladakhi herders and urban Kashmiri artisans alike, keeping one of the world’s finest wool lineages alive.',
    process: [
      { title: 'Spring Combing', detail: 'Herders gently comb the soft winter underfleece without harming the goats.' },
      { title: 'Hand-Spinning', detail: 'Women spin wispy clouds of fiber into impossibly fine yarn using a traditional yender wheel.' },
      { title: 'Handloom Weaving', detail: 'Artisans weave the fragile threads with rhythmic foot-pedal tension on narrow wooden looms.' },
      { title: 'Sozni Embroidery', detail: 'Fine satin stitches trace delicate paisleys so neatly the reverse mirrors the front.' }
    ],
    authenticity: 'Genuine GI-tagged Kashmiri Pashmina carries a micro-stamped security label. Unlike glossy power-loom viscose blends, authentic Pashmina feels softly matte, warm, and slightly textured.',
    care: 'Hand wash gently only when needed in cool water with mild wool detergent; dry flat in shade. Store folded inside breathable cotton with dried neem leaves.',
    artisanNote: 'Spinners, dyers, weavers, naqqash pattern drawers, and embroiderers form a delicate chain of five distinct crafts inside one shawl.',
    artisanProfile: {
      community: 'Changpa Herders & Srinagar Artisan Guilds',
      experience: '10–35+ years across five hereditary crafts',
      tools: 'Wooden yender spinning wheel, narrow handloom, fine Sozni needle',
      skills: ['Hand-Spinning', 'Natural Dyeing', 'Delicate Weaving', 'Sozni Embroidery'],
      howCreated: 'Changpa nomads comb soft winter fleece in Ladakh; Srinagar women hand-spin whisper-thin yarn before weavers and needlework masters complete reversible paisley motifs.'
    }
  },
  {
    id: 'jaipur-blue-pottery',
    name: 'Jaipur Blue Pottery',
    subtitle: 'Quartz-based ceramics glazed in cobalt & turquoise',
    category: 'pottery',
    categoryLabel: 'Pottery',
    region: 'west',
    regionLabel: 'West India',
    state: 'Rajasthan',
    cluster: 'Jaipur & Kot Jewar',
    giTag: true,
    giYear: '2008',
    featured: true,
    image: 'assets/blue-pottery.jpg',
    fallbackGradient: 'linear-gradient(135deg, #1B4965 0%, #2C7DA0 55%, #E7F0F4 100%)',
    materials: 'Crushed quartz stone, glass & fuller’s earth',
    craftTime: '10 – 14 days per batch',
    priceRange: '₹350 – ₹4,800',
    motifs: ['Lotus Petals', 'Mughal Vines', 'Peacocks', 'Geometric Borders'],
    story: 'Unlike ordinary earthenware, Jaipur Blue Pottery contains no clay at all. Its luminous milky body is shaped from powdered quartz, glass, gum, and multani mitti, hand-painted with mineral oxides, and fired once at low temperature.',
    history: 'Arriving in Rajasthan via Turko-Persian potters in the 14th century, Blue Pottery blossomed under Maharaja Sawai Ram Singh II in 19th-century Jaipur before rural artisan guilds revived it globally in the 1960s.',
    tradition: 'Potters mix powdered quartz, glass, and gum entirely without clay, mold forms by hand, paint mineral cobalt and turquoise motifs with squirrel-hair brushes, and fire once in wood-ash kilns.',
    culturalImportance: 'Iconic to Rajasthan’s architectural identity, Blue Pottery reflects a vibrant cultural bridge between Persian glaze artistry and Jaipur’s palace aesthetics, turning everyday vessels into luminous art.',
    process: [
      { title: 'Quartz Dough Mixing', detail: 'Powdered quartz, glass cullet, sajji, and gum are kneaded with water into a pliable paste.' },
      { title: 'Molding & Smoothing', detail: 'Forms are pressed in plaster molds, sun-dried, and gently sanded smooth with stone.' },
      { title: 'Freehand Mineral Painting', detail: 'Squirrel-hair brushes lay down cobalt blue, copper turquoise, and ochre floral patterns.' },
      { title: 'Glazing & Low Firing', detail: 'Pieces are dipped in silica glaze and kiln-fired around 800°C to fuse vibrant sheen.' }
    ],
    authenticity: 'Tap the rim gently: quartz-based ware gives a slightly brighter, crisp ring than porous terracotta, and the surface often shows tiny charming glaze pinholes.',
    care: 'Decorative items wipe clean with a damp soft cloth. Food-safe pieces should be hand-washed gently; avoid microwave ovens and sudden boiling-to-cold shifts.',
    artisanNote: 'Revived in 20th-century Jaipur from historic Turko-Persian traditions, the craft now sustains dozens of rural family workshops around Kot Jewar.',
    artisanProfile: {
      community: 'Jaipur & Kot Jewar Pottery Artisans',
      experience: '8–30+ years of kiln mastery',
      tools: 'Plaster molds, river stone sanders, squirrel-hair brushes, wood-ash kiln',
      skills: ['Quartz Dough Mixing', 'Plaster Molding', 'Mineral Brushwork', 'Low-Temp Glazing'],
      howCreated: 'Artisans knead crushed quartz and glass instead of clay, mold each vessel by hand, paint floral motifs in cobalt and turquoise oxides, and glaze-fire gently at 800°C.'
    }
  },
  {
    id: 'kutch-ajrakh',
    name: 'Kutch Ajrakh Block Print',
    subtitle: 'Natural-dyed geometric cotton printed in 16 stages',
    category: 'textiles',
    categoryLabel: 'Textiles',
    region: 'west',
    regionLabel: 'West India',
    state: 'Gujarat',
    cluster: 'Ajrakhpur, Bhuj',
    giTag: true,
    giYear: '2024',
    featured: false,
    image: 'assets/ajrakh.jpg',
    fallbackGradient: 'linear-gradient(135deg, #1B3B5F 0%, #8E3B2E 58%, #E6D3BC 100%)',
    materials: 'Cotton, carved teak blocks, indigo & madder',
    craftTime: '14 – 21 days',
    priceRange: '₹950 – ₹7,500',
    motifs: ['Starburst (Taro)', 'Trefoil Cloud', 'Ripple Wave', 'Diamond Lattice'],
    story: 'Meaning “keep it today” or linked to the Arabic word for blue, Ajrakh is a meditative dialogue between sun, river water, and carved wood. Artisans align multiple wooden blocks with pinpoint precision to print jewel-like symmetry on both sides.',
    history: 'Tracing roots over 3,000 years to the Indus Valley civilization, Ajrakh matured among Sindhi and Kutch Khatri printing communities migrating between Sindh, Rajasthan, and coastal Gujarat.',
    tradition: 'Printers follow a meticulous 16-step cycle aligned with seasons and moonlight — using carved teak blocks, natural river washes, living indigo vats, and madder root baths cured in open desert sun.',
    culturalImportance: 'Historically worn as a badge of honor and hospitality by desert pastoralists across Kutch and Sindh, Ajrakh encodes sacred cosmic geometry reflecting night skies, rivers, and desert earth.',
    process: [
      { title: 'Scouring & Mordanting', detail: 'Cotton is washed with camel dung, harda (myrobalan), and oils to open fibers for natural dyes.' },
      { title: 'Resist Printing', detail: 'Lime and gum paste are stamped with hand-carved teak blocks to protect white outlines.' },
      { title: 'Indigo & Madder Baths', detail: 'Cloths are repeatedly dipped in living indigo vats and boiled with madder root and pomegranate peel.' },
      { title: 'Desert Sun Curing', detail: 'Finished lengths are rinsed cleanly and spread across open Kutch earth to cure in sunlight.' }
    ],
    authenticity: 'True natural Ajrakh has an earthy, slightly sweet scent of herbs and indigo, soft bleed near edges, and rich matte depth rather than plastic surface ink.',
    care: 'Wash separately in cool water for the first two washes using gentle pH-neutral soap. Dry in shade to preserve luminous indigo and madder tones.',
    artisanNote: 'After the 2001 Gujarat earthquake, master Khatri printers rebuilt a thriving cooperative village aptly named Ajrakhpur near Bhuj.',
    artisanProfile: {
      community: 'Ajrakhpur Khatri Block-Printing Families',
      experience: '12–40+ years of natural dye wisdom',
      tools: 'Hand-carved teak blocks, dye vats, copper cauldrons, sunlit drying fields',
      skills: ['Block Alignment', 'Resist Paste Mixing', 'Indigo Vat Tending', 'Natural Mordanting'],
      howCreated: 'Printers stamp lime and gum resist symmetrically across both sides of cotton cloth, alternating indigo dips and boiled madder baths cured slowly under Kutch sunlight.'
    }
  },
  {
    id: 'kanjeevaram-silk',
    name: 'Kanjeevaram Silk',
    subtitle: 'Heavy mulberry silk interlocked with temple zari borders',
    category: 'textiles',
    categoryLabel: 'Textiles',
    region: 'south',
    regionLabel: 'South India',
    state: 'Tamil Nadu',
    cluster: 'Kanchipuram',
    giTag: true,
    giYear: '2005',
    featured: false,
    image: 'assets/kanjeevaram.jpg',
    fallbackGradient: 'linear-gradient(135deg, #164E3F 0%, #2D6A4F 50%, #C6922D 100%)',
    materials: 'Three-ply mulberry silk & silver-gold zari',
    craftTime: '12 – 45 days',
    priceRange: '₹7,500 – ₹80,000+',
    motifs: ['Temple Spire (Korvai)', 'Yali Mythical Lion', 'Peacock (Mayil)', 'Checks & Coins'],
    story: 'Born in the temple town of Kanchipuram, Kanjeevaram silk is prized for its heirloom weight and shimmering contrast borders. Using the Korvai technique, weavers lock a separately dyed border onto the body so tightly that it never tears away.',
    history: 'Rooted over 400 years ago when two major South Indian weaving communities settled in Kanchipuram during Vijayanagara rule, Kanjeevaram silk grew tightly intertwined with Pallava and Chola temple arts.',
    tradition: 'Three-ply mulberry silk threads are twisted heavy and joined to separately dyed borders via the signature two-weaver Korvai technique, translating carved temple spires and peacocks into woven gold.',
    culturalImportance: 'Deeply woven into Tamil wedding rituals, Bharatanatyam recitals, and temple festivals, each Kanjeevaram saree is treasured across generations as an auspicious emblem of South Indian heritage.',
    process: [
      { title: 'Three-Ply Twisting', detail: 'Three silk threads are twisted together, lending Kanjeevaram its famous drape and durability.' },
      { title: 'Warp & Contrast Setup', detail: 'Body and border warps are tensioned independently in bold complementary temple hues.' },
      { title: 'Korvai Interlocking', detail: 'Two weavers synchronize three shuttles to fuse border and body seamlessly across every throw.' },
      { title: 'Pallu Joining (Petni)', detail: 'The elaborate decorative end-piece is twisted and joined by hand right on the loom.' }
    ],
    authenticity: 'Look for the Silk Mark tag and a subtle zigzag join line where a contrast Korvai border meets the body. Pure silver zari ages warmly rather than flaking bright yellow.',
    care: 'Dry clean only. Store wrapped individually in soft cotton away from naphthalene balls and direct humidity. Air out gently once a year.',
    artisanNote: 'Many Kanchipuram motifs echo stone carvings found inside the town’s ancient Pallava and Chola temples just steps from the looms.',
    artisanProfile: {
      community: 'Kanchipuram Handloom Silk Weavers',
      experience: '15–45+ years on traditional looms',
      tools: 'Three-shuttle wooden loom, twisted warp frame, silk twisting spindle',
      skills: ['Three-Ply Twisting', 'Korvai Interlocking', 'Petni Pallu Joining', 'Temple Motif Drafting'],
      howCreated: 'Two weavers work opposite ends of the loom simultaneously, throwing three shuttles to fuse contrast zari borders seamlessly onto heavy mulberry silk.'
    }
  },
  {
    id: 'channapatna-toys',
    name: 'Channapatna Wooden Toys',
    subtitle: 'Glossy lathe-turned ivorywood coated in natural lacquer',
    category: 'woodwork',
    categoryLabel: 'Woodwork',
    region: 'south',
    regionLabel: 'South India',
    state: 'Karnataka',
    cluster: 'Channapatna',
    giTag: true,
    giYear: '2005',
    featured: false,
    image: 'assets/channapatna.jpg',
    fallbackGradient: 'linear-gradient(135deg, #B84A2D 0%, #D98A2B 55%, #3B7A57 100%)',
    materials: 'Wrightia tinctoria wood & vegetable lac',
    craftTime: '1 – 4 days per set',
    priceRange: '₹200 – ₹2,500',
    motifs: ['Spinning Tops', 'Nested Dolls', 'Smooth Animal Figures', 'Rattles'],
    story: 'Affectionately called “Gombegala Ooru” (Toy Town), Channapatna blends smooth locally grown ivorywood with safe plant-dyed lacquer made from turmeric, indigo, kumkum, and shellac — making these bright heirlooms safe even for toddlers.',
    history: 'Originating in the late 18th century when Tipu Sultan invited Persian lacquer artisans to train local Karnataka woodworkers, Channapatna quickly became celebrated as South India’s “Toy Town.”',
    tradition: 'Artisans turn seasoned ivorywood on hand lathes, apply heat-melted shellac tinted with turmeric, indigo, and kumkum, and buff toys to mirror sheen using dried kewra palm leaves.',
    culturalImportance: 'Celebrated in Karnataka’s Dasara doll displays (Gombe Habba), Channapatna toys carry forward centuries of joyful, chemical-free childhood play and sustainable rural craftsmanship.',
    process: [
      { title: 'Wood Seasoning', detail: 'Soft, fine-grained Wrightia tinctoria (aale mara) logs are air-dried until crack-free.' },
      { title: 'Lathe Turning', detail: 'Artisans shape spheres, curves, and miniature figures using hand chisels on spinning lathes.' },
      { title: 'Natural Lac Coloring', detail: 'Colored shellac sticks melt from friction directly onto the spinning wood for vibrant bands.' },
      { title: 'Palm-Leaf Polishing', detail: 'A dry kewra (screw pine) leaf buffs the spinning toy to a glass-like natural gloss.' }
    ],
    authenticity: 'Genuine Channapatna toys feel smooth and slightly warm rather than sticky or overly plastic. Look for fine concentric turning rings and natural jewel tones.',
    care: 'Wipe clean with a dry or slightly damp cloth. Avoid soaking in water or leaving in scorching direct sunlight, which can dull the natural lac sheen.',
    artisanNote: 'The craft flourished under Tipu Sultan’s patronage in the late 18th century when Persian lacquering techniques met local Karnataka woodworking.',
    artisanProfile: {
      community: 'Channapatna Toy Town Woodworkers',
      experience: '6–28+ years of lathe turning',
      tools: 'Hand wood lathe, curved iron chisels, lac color sticks, dry kewra leaf',
      skills: ['Precision Lathe Turning', 'Natural Lac Blending', 'Heat-Friction Coloring', 'Palm-Leaf Buffing'],
      howCreated: 'Seasoned ivorywood spins on a lathe while chisels carve rounded forms; colored vegetable shellac sticks melt straight onto the warm wood and are buffed glossy with dry leaves.'
    }
  },
  {
    id: 'bidriware',
    name: 'Bidriware Metalcraft',
    subtitle: 'Matte blackened alloy inlaid with gleaming pure silver',
    category: 'metalwork',
    categoryLabel: 'Metal Crafts',
    region: 'south',
    regionLabel: 'South India',
    state: 'Karnataka',
    cluster: 'Bidar',
    giTag: true,
    giYear: '2006',
    featured: false,
    image: 'assets/bidriware.jpg',
    fallbackGradient: 'linear-gradient(135deg, #1E1F24 0%, #3E424B 60%, #D0D4DC 100%)',
    materials: 'Zinc-copper alloy, pure silver & Bidar fort soil',
    craftTime: '1 – 3 weeks',
    priceRange: '₹1,200 – ₹18,000',
    motifs: ['Poppy Flower (Phool)', 'Star & Vine', 'Fish Scale', 'Aftaba Crest'],
    story: 'Unique to the Deccan town of Bidar, Bidriware captivates through dramatic contrast: jet-black matte metal etched and inlaid with luminous pure silver wire. Its unforgettable obsidian patina comes from mineral-rich soil collected inside Bidar Fort.',
    history: 'Developed in 14th-century Bidar under the Bahmani Sultanate when master metalworkers brought Persian inlay artistry to the Deccan, Bidriware flourished as prized ceremonial and royal tableware.',
    tradition: 'Carved zinc-copper castings are inlaid with pure silver wire and submerged in a secret mineral paste made from centuries-old soil gathered inside the shaded walls of Bidar Fort.',
    culturalImportance: 'An emblem of Karnataka’s Deccan courtly refinement, Bidriware fuses Persian-inspired floral geometry with rare local earth chemistry found nowhere else in India.',
    process: [
      { title: 'Alloy Casting', detail: 'A molten blend of 16 parts zinc to 1 part copper is cast in smooth clay-sand molds.' },
      { title: 'Chiseling Patterns', detail: 'Fine steel chisels engrave floral outlines onto the bright silvery surface.' },
      { title: 'Pure Silver Inlay', detail: 'Thin silver wire or sheet is hammered tightly into every recessed groove.' },
      { title: 'Soil Oxidation Bath', detail: 'Boiling the piece in Bidar soil and ammonium chloride turns the alloy velvety black while silver stays radiant.' }
    ],
    authenticity: 'Real Bidriware has reassuring weight and a deep chalky-black finish — never glossy painted black. Silver stays bright even when the background darkens.',
    care: 'Dust gently with a dry microfiber cloth. Never scrub with abrasive metal polish or immerse in harsh detergents, which can disturb the oxidized surface.',
    artisanNote: 'Legend holds that Bidriware arrived in the 14th century during the Bahmani Sultanate and remains impossible to replicate without Bidar’s unique fort soil.',
    artisanProfile: {
      community: 'Bidar Metalwork & Silver-Inlay Guilds',
      experience: '12–35+ years in metal chasing',
      tools: 'Clay-sand casting molds, fine steel chisels, chasing hammer, fort soil bath',
      skills: ['Alloy Casting', 'Floral Engraving', 'Pure Silver Inlay', 'Soil Patina Oxidation'],
      howCreated: 'After casting zinc-copper shapes, artisans carve slender channels, hammer pure silver wire flush inside, and boil the vessel in mineral-rich Bidar Fort soil to turn the metal matte black.'
    }
  },
  {
    id: 'madhubani-painting',
    name: 'Madhubani Painting',
    subtitle: 'Intricate Mithila folk storytelling in double-line ink',
    category: 'painting',
    categoryLabel: 'Paintings',
    region: 'east',
    regionLabel: 'East India',
    state: 'Bihar',
    cluster: 'Mithila & Jitwarpur',
    giTag: true,
    giYear: '2007',
    featured: true,
    image: 'assets/madhubani.jpg',
    fallbackGradient: 'linear-gradient(135deg, #8A2D1E 0%, #D49A2A 55%, #2D5A43 100%)',
    materials: 'Handmade cotton paper, bamboo nibs & natural dyes',
    craftTime: '3 days – 4 weeks',
    priceRange: '₹600 – ₹15,000',
    motifs: ['Lotus & Fish', 'Tree of Life', 'Peacock Duet', 'Kohbar Fertility Mandalas'],
    story: 'Originally painted by women on freshly plastered mud walls to celebrate weddings and harvests in Bihar’s Mithila region, Madhubani art fills every corner with rhythm — celebrating harmony between people, rivers, sun, moon, and forests.',
    history: 'Mentioned in folklore dating back to the Ramayana era in ancient Mithila, Madhubani art remained a domestic wall-painting ritual until women artists transferred it onto handmade paper during the 1960s.',
    tradition: 'Painted with bamboo nibs and natural soot, turmeric, indigo, and plant pigments, artists fill every border with rhythmic double-line outlines (Kachni) or rich flat fills (Bharni) depicting epics and nature.',
    culturalImportance: 'Passing from mothers to daughters for centuries, Madhubani transforms household courtyards into living storybooks of weddings (Kohbar), festivals, ecology, and women’s cultural voice.',
    process: [
      { title: 'Paper Sizing', detail: 'Handmade paper is lightly treated to create a warm, matte, ink-friendly surface.' },
      { title: 'Double-Line Drawing', detail: 'Using twigs or bamboo nibs, artists draw expressive double borders without leaving empty voids.' },
      { title: 'Pigment Filling', detail: 'Turmeric yellow, indigo, soot black, ochre, and plant greens fill panels in Bharni or Kachni styles.' },
      { title: 'Hatching & Details', detail: 'Tight parallel lines, dots, and miniature blossoms bring rhythmic movement to the entire frame.' }
    ],
    authenticity: 'True hand-painted Madhubani reveals tiny variations in nib pressure and visible paper texture — unlike flat laser prints with identical repeated hatches.',
    care: 'Frame behind UV-protective glass out of harsh direct sunlight and damp walls to keep natural plant and mineral pigments luminous for decades.',
    artisanNote: 'Mithila women brought their courtyard tradition onto paper during the 1960s, turning domestic storytelling into an internationally celebrated art movement.',
    artisanProfile: {
      community: 'Mithila & Jitwarpur Women Folk Artists',
      experience: '5–40+ years passed mother to daughter',
      tools: 'Bamboo twigs, nibs, handmade cotton paper, stone mortar pigment bowls',
      skills: ['Double-Line Inkwork', 'Natural Pigment Grinding', 'Kachni Hatching', 'Sacred Composition'],
      howCreated: 'Using fine twigs and handmade paper, artists outline folk myths with expressive double borders and fill every corner with turmeric, indigo, soot, and ochre natural colors.'
    }
  },
  {
    id: 'bankura-terracotta',
    name: 'Bankura Terracotta',
    subtitle: 'Sculptural burnt-sienna horses & temple plaques',
    category: 'pottery',
    categoryLabel: 'Pottery',
    region: 'east',
    regionLabel: 'East India',
    state: 'West Bengal',
    cluster: 'Panchmura & Bishnupur',
    giTag: true,
    giYear: '2018',
    featured: false,
    image: 'assets/bankura.jpg',
    fallbackGradient: 'linear-gradient(135deg, #6E2C1B 0%, #A84A2F 58%, #E2B38A 100%)',
    materials: 'Local riverine alluvial clay & natural slip',
    craftTime: '7 – 12 days',
    priceRange: '₹300 – ₹6,500',
    motifs: ['Long-Necked Horse', 'Temple Relief Panels', 'Sacred Elephants', 'Folk Musicians'],
    story: 'Recognized globally as an emblem of Indian craft, the elongated Bankura horse began as a devotional offering placed beneath village banyan trees. Wheel-thrown hollow parts are joined smoothly and baked to warm terracotta red.',
    history: 'Flourishing for over 400 years in Bengal’s Bishnupur and Panchmura clusters alongside the terracotta temples of the Malla kings, the Bankura horse emerged as a distinctive sculptural folk icon.',
    tradition: 'Potter families wheel-throw legs, torso, neck, and ears separately from tempered river clay, join them with wet slip, add coiled collars, and fire slowly in wood kilns to warm red or smoky black.',
    culturalImportance: 'Offered in rural Bengali shrines as prayers for harvest and protection, the Bankura horse also serves as the iconic national logo of the All India Handicrafts Board.',
    process: [
      { title: 'Clay Tempering', detail: 'Fine river clay is blended with sand and wedged carefully to prevent air pockets.' },
      { title: 'Component Throwing', detail: 'Legs, neck, torso, and tall arched ears are thrown separately on a hand-spun wheel.' },
      { title: 'Assembly & Detailing', detail: 'Slightly firm pieces are joined with wet slip and decorated with delicate hand-applied clay bands.' },
      { title: 'Open-Kiln Firing', detail: 'Slow wood-fired baking creates either signature terracotta red or smoky black finishes.' }
    ],
    authenticity: 'Look for a clean hollow interior inside larger horses and crisp hand-attached ornamental collars rather than heavy solid plaster casts.',
    care: 'Keep dry and dust with a soft paintbrush. Avoid dropping on stone floors; terracotta’s earthy patina deepens attractively with age.',
    artisanNote: 'In Panchmura village near Bishnupur, potter families have shaped both ritual horses and architectural temple tiles for over four centuries.',
    artisanProfile: {
      community: 'Panchmura Kumbhakar Potter Families',
      experience: '10–35+ years of wheel & kiln craft',
      tools: 'Hand-spun potter’s wheel, bamboo ribs, wet slip bowl, wood-fired open kiln',
      skills: ['Clay Tempering', 'Hollow Wheel-Throwing', 'Component Joining', 'Open-Kiln Firing'],
      howCreated: 'Separate hollow legs, torso, neck, and tall arched ears are thrown on the wheel, joined delicately with clay slip, ringed with ornamental bands, and baked in slow wood kilns.'
    }
  },
  {
    id: 'dhokra-brass',
    name: 'Dhokra Brass Craft',
    subtitle: '4,000-year-old lost-wax bronze & brass folk sculpture',
    category: 'metalwork',
    categoryLabel: 'Metal Crafts',
    region: 'central',
    regionLabel: 'Central India',
    state: 'Chhattisgarh',
    cluster: 'Bastar & Kondagaon',
    giTag: true,
    giYear: '2018',
    featured: false,
    image: 'assets/dhokra.jpg',
    fallbackGradient: 'linear-gradient(135deg, #4F3A1D 0%, #8C6226 55%, #D9B467 100%)',
    materials: 'Beeswax, river clay & reclaimed brass',
    craftTime: '1 – 3 weeks',
    priceRange: '₹650 – ₹12,000',
    motifs: ['Coiled Deer & Bulls', 'Tribal Musicians', 'Oil Lamps (Diya)', 'Story Vessels'],
    story: 'Using the exact lost-wax (cire perdue) technique glimpsed in Indus Valley artifacts, Dhokra artisans sculpt each clay core with coiled beeswax threads. Because the clay mold is shattered after pouring, every single piece is truly one of a kind.',
    history: 'Directly descended from the 4,000-year-old lost-wax casting technique seen in Mohenjo-daro’s Dancing Girl, Dhokra was preserved by nomadic metalworker clans across Chhattisgarh, Odisha, and Bengal.',
    tradition: 'Artisans wrap hand-rolled beeswax threads over dried clay cores, coat them with river silt, and pour molten reclaimed brass — shattering the one-time mold so no two sculptures are ever identical.',
    culturalImportance: 'Continuously practiced for over 4,000 years, Dhokra preserves living tribal folklore, forest deities, and musical traditions across central India’s indigenous communities.',
    process: [
      { title: 'Clay Core Building', detail: 'A rough figurine shape is built from river clay and paddy husk, then dried in shade.' },
      { title: 'Wax-Thread Sculpting', detail: 'Hand-rolled threads of beeswax are wound tightly over the core to form lively textures.' },
      { title: 'Mold Encasing', detail: 'Layers of fine silt and dung coat the wax model, leaving a small channel to pour metal.' },
      { title: 'Pouring & Breaking Free', detail: 'Molten brass replaces melting wax; once cooled, the clay shell is broken open forever.' }
    ],
    authenticity: 'Authentic Dhokra carries charming asymmetry, visible fine coiled lines, and zero mold seam lines because no two pieces share the same cast.',
    care: 'Keep its warm antique patina by wiping gently with a soft dry cloth. Use mild lemon juice only if you prefer a brighter golden shine.',
    artisanNote: 'The craft takes its name from the nomadic Dhokra Damar metalworkers whose artistry connects central India with Odisha and West Bengal.',
    artisanProfile: {
      community: 'Bastar & Kondagaon Dhokra Damar Clans',
      experience: '12–40+ years of lost-wax casting',
      tools: 'Beeswax press, bamboo spatulas, clay crucible, open charcoal hearth',
      skills: ['Clay Core Sculpting', 'Wax-Thread Coiling', 'Mold Encasing', 'Molten Brass Pouring'],
      howCreated: 'Coiled beeswax threads decorate a dried clay core wrapped in silt; molten brass melts out the wax inside an open kiln before artisans crack the mold free for a one-of-a-kind cast.'
    }
  },
  {
    id: 'muga-silk',
    name: 'Assam Muga Silk',
    subtitle: 'Naturally golden wild silk unique to Assam',
    category: 'textiles',
    categoryLabel: 'Textiles',
    region: 'northeast',
    regionLabel: 'Northeast India',
    state: 'Assam',
    cluster: 'Sualkuchi',
    giTag: true,
    giYear: '2007',
    featured: false,
    image: 'assets/muga-silk.jpg',
    fallbackGradient: 'linear-gradient(135deg, #8A6218 0%, #C6922D 52%, #F1D38A 100%)',
    materials: 'Wild Antheraea assamensis golden silk',
    craftTime: '15 – 60 days',
    priceRange: '₹9,000 – ₹75,000+',
    motifs: ['Kaziranga Rhino', 'Japi Hat', 'Kalka Vine', 'Diamond Buti'],
    story: 'Spun by semi-domesticated silkworms found solely in the lush valleys of Assam, Muga is famous for its natural liquid-gold luster — achieved with zero yellow dye. Remarkably, its golden shimmer grows richer and brighter with every gentle wash.',
    history: 'Mentioned in medieval chronicles and treasured by Assam’s Ahom dynasty from the 13th to 19th centuries, golden Muga silk was once strictly reserved for royal court attire and ceremonial gifts.',
    tradition: 'Semi-wild silkworms graze outdoors on aromatic Som trees in the Brahmaputra valley before Sualkuchi weavers transform naturally honey-gold filaments into handloom mekhela chadars and shawls.',
    culturalImportance: 'Once reserved for Ahom royalty, Muga silk is worn during Bihu celebrations and weddings as the luminous pride of Assamese cultural identity and ecological harmony.',
    process: [
      { title: 'Som-Leaf Rearing', detail: 'Silkworms feed outdoors on aromatic Som and Sualu trees across misty Brahmaputra groves.' },
      { title: 'Cocoon Reeling', detail: 'Steamed golden cocoons are skillfully reeled into strong, lustrous filaments by hand.' },
      { title: 'Traditional Looming', detail: 'Weavers in Sualkuchi interlace delicate crimson, emerald, or ivory geometric motifs.' },
      { title: 'Natural Sun Luster', detail: 'Gentle rinsing awakens the silk’s natural honey-gold iridescence.' }
    ],
    authenticity: 'True Muga has an unmistakable warm amber-gold glow (never flat metallic yellow) and carries the official GI Muga emblem issued in Assam.',
    care: 'Hand wash gently in cool water with mild soap or dry clean. Dry in shade away from harsh afternoon sun and fold loosely in muslin.',
    artisanNote: 'Known as the “Manchester of the East,” the riverside town of Sualkuchi hums with handlooms in almost every household courtyard.',
    artisanProfile: {
      community: 'Sualkuchi Silk Weavers & Rearers',
      experience: '10–38+ years of wild-silk mastery',
      tools: 'Bamboo fly-shuttle loom, cocoon reeling basin, spindle bobbin winder',
      skills: ['Som-Tree Sericulture', 'Golden Cocoon Reeling', 'Motif Interlacing', 'Natural Sun Finishing'],
      howCreated: 'Outdoor silkworms feed on aromatic Som leaves; artisans gently steam and reel natural golden filaments before weaving crisp traditional motifs on household courtyard looms.'
    }
  },
  {
    id: 'northeast-bamboo',
    name: 'Cane & Bamboo Craft',
    subtitle: 'Architectural hand-woven baskets, lamps & living ware',
    category: 'bamboo',
    categoryLabel: 'Bamboo',
    region: 'northeast',
    regionLabel: 'Northeast India',
    state: 'Assam & Tripura',
    cluster: 'Majuli & Agartala',
    giTag: false,
    giYear: 'Heritage Craft',
    featured: false,
    image: 'assets/bamboo-craft.jpg',
    fallbackGradient: 'linear-gradient(135deg, #4A6B53 0%, #8E7444 58%, #E1CCA0 100%)',
    materials: 'Split hill bamboo & seasoned cane strips',
    craftTime: '1 – 5 days per piece',
    priceRange: '₹250 – ₹4,200',
    motifs: ['Herringbone Weave', 'Hexagonal Open Mesh', 'Spiral Rim Bindings', 'Japi Curves'],
    story: 'In Northeast India, bamboo is poetry in architecture. From featherlight fish traps and ceremonial Japi hats to contemporary pendant lamps and tea trays, split-bamboo weavers transform a fast-growing renewable grass into lasting sculpture.',
    history: 'Shaped across millennia in the forested river valleys of Assam, Tripura, and Northeast India, bamboo craft evolved as a complete material culture spanning bridges, granaries, fish traps, and hats.',
    tradition: 'Mature winter bamboo is shaved into silky strips using curved dao blades and interlocked by hand into twill, hexagonal, or spiral weaves without a single nail or synthetic glue.',
    culturalImportance: 'Central to daily hospitality, music, shelter, and Bihu rituals across Assam and Tripura, bamboo weaving embodies zero-waste living deeply rooted in Northeast community life.',
    process: [
      { title: 'Selective Harvesting', detail: 'Mature culms are harvested in dry winter months when starch levels are lowest and strength peaks.' },
      { title: 'Precision Splitting', detail: 'Artisans shave silky, even millimeter-thin strips using curved dao blades.' },
      { title: 'Geometric Weaving', detail: 'Strips interlace in twill, hexagonal, or spiral weaves without a single metal nail.' },
      { title: 'Smoking & Sealing', detail: 'Finished vessels are smoked softly over hearth warmth to protect against moisture and insects.' }
    ],
    authenticity: 'Inspect the weave tension and rims: handmade bamboo feels light yet springy, with tight cane bindings securing edges cleanly.',
    care: 'Keep in dry, airy spaces. Brush dust off gently with a dry soft brush; if damp, air dry completely in shade so fibers stay taut.',
    artisanNote: 'Because bamboo matures in 3–5 years and regenerates naturally without replanting, Northeast weaving offers one of India’s most sustainable design traditions.',
    artisanProfile: {
      community: 'Majuli & Tripura Bamboo Craft Collectives',
      experience: '8–30+ years of cane & bamboo weaving',
      tools: 'Curved dao knife, strip gauging blade, rim tension awl, hearth smoker',
      skills: ['Selective Harvesting', 'Precision Splitting', 'Geometric Plaiting', 'Natural Smoking'],
      howCreated: 'Mature winter bamboo culms are shaved into ribbon-thin strips and tightly interwoven into herringbone, hexagonal, and spiral baskets before gentle hearth smoking protects them.'
    }
  },
  {
    id: 'meenakari-jewellery',
    name: 'Meenakari Jewellery',
    subtitle: 'Kiln-fired ruby, emerald & sapphire enamel on gold and silver',
    category: 'jewellery',
    categoryLabel: 'Jewellery',
    region: 'west',
    regionLabel: 'West India',
    state: 'Rajasthan',
    cluster: 'Jaipur (Johari Bazaar)',
    giTag: true,
    giYear: '2016',
    featured: false,
    image: 'assets/meenakari.svg',
    fallbackGradient: 'linear-gradient(135deg, #3E1722 0%, #7B2832 55%, #1E4D57 100%)',
    materials: '22k gold/silver, crushed mineral enamels & kundan stones',
    craftTime: '5 – 20 days per piece',
    priceRange: '₹2,800 – ₹95,000+',
    motifs: ['Lotus Blossom', 'Peacock Plume', 'Kairi Paisley', 'Floral Vine'],
    story: 'Brought to Jaipur’s royal courts centuries ago, Meenakari fuses jewel-bright mineral glass powders onto finely engraved metal. Even the hidden back of a necklace blooms with delicate ruby and emerald enamel art.',
    history: 'Introduced to Amer and Jaipur by Raja Man Singh I in the 16th century with master Persian enamellers from Lahore, Meenakari reached its pinnacle in Rajasthan’s royal Johari Bazaar workshops.',
    tradition: 'Artisans engrave fine floral channels into gold or silver, pack them with crushed mineral glass oxides, and kiln-fire each jewel hue individually from deepest red to translucent emerald.',
    culturalImportance: 'Prized in Rajasthani bridal trousseaus and festive heirlooms, Meenakari celebrates hidden beauty — honoring the belief that even the side touching the wearer’s heart deserves royal artistry.',
    process: [
      { title: 'Design & Engraving', detail: 'Goldsmiths draw floral motifs and carve shallow recessed channels (khodna) onto the metal surface.' },
      { title: 'Enamel Grinding', detail: 'Natural mineral glass oxides are ground with water into silky pastes of deep red, green, and blue.' },
      { title: 'Color Filling & Firing', detail: 'Each hue is applied with tiny quills and kiln-fired individually from highest to lowest melting point.' },
      { title: 'Polishing & Setting', detail: 'Cooled enamel is buffed to mirror brilliance and paired with kundan stones or pearl drops.' }
    ],
    authenticity: 'Genuine Jaipur Meenakari shows crisp metal walls dividing luminous translucent enamel colors — never flat cold-painted resin.',
    care: 'Store individually in soft velvet pouches away from perfumes, hairspray, and water. Wipe gently with a dry lint-free cloth after wearing.',
    artisanNote: 'Master Meenakar families in Jaipur’s old walled city keep centuries-old furnace firing schedules passed down verbally across generations.',
    artisanProfile: {
      community: 'Jaipur Johari Bazaar Meenakars',
      experience: '12–40+ years of enamel & goldwork',
      tools: 'Fine engraving burins, quill applicators, mortar & pestle, enamel furnace',
      skills: ['Metal Engraving', 'Mineral Grinding', 'Multi-Stage Firing', 'Mirror Buffing'],
      howCreated: 'Goldsmiths carve recessed floral beds, grind colored mineral glass oxides into fine paste, apply hues with delicate quills, and fire each shade sequentially inside glowing mini-furnaces.'
    }
  },
  {
    id: 'tarakasi-filigree',
    name: 'Cuttack Tarakasi Filigree',
    subtitle: 'Featherlight lacy jewellery woven from pure silver wire',
    category: 'jewellery',
    categoryLabel: 'Jewellery',
    region: 'east',
    regionLabel: 'East India',
    state: 'Odisha',
    cluster: 'Cuttack',
    giTag: true,
    giYear: '2024',
    featured: false,
    image: 'assets/tarakasi.svg',
    fallbackGradient: 'linear-gradient(135deg, #19232E 0%, #273647 58%, #637589 100%)',
    materials: 'Pure sterling silver wire (92.5%+)',
    craftTime: '3 – 12 days per piece',
    priceRange: '₹1,400 – ₹18,500',
    motifs: ['Lotus Medallion', 'Jhumka Bells', 'Paisley Curl', 'Temple Crown'],
    story: 'Meaning “wire work,” Cuttack’s Tarakasi turns hair-thin silver strands into airy lacework resembling frost on glass. Artisans bend, twist, and solder hundreds of delicate curls to shape earrings, bangles, brooches, and bridal crowns.',
    history: 'Practiced in Odisha’s Cuttack for over 500 years along ancient maritime trade links, Tarakasi silver filigree flourished with royal patronage and earned its prestigious GI tag in 2024.',
    tradition: 'Pure silver is drawn through steel plates into hair-thin wire, curled meticulously with tweezers inside delicate outlines, and micro-soldered into frost-like lacework by hereditary silversmiths.',
    culturalImportance: 'Celebrated in Odissi classical dance ornaments and grand Durga Puja silver pandals (Chandi Medha), Tarakasi embodies Odisha’s enduring devotion and jewel-like precision.',
    process: [
      { title: 'Wire Drawing', detail: 'Pure silver bars are drawn through steel plates until they form silky filaments thinner than twine.' },
      { title: 'Frame Shaping', detail: 'Slightly thicker silver wire builds the outer silhouette of a pendant, earring, or medallion.' },
      { title: 'Lace Filling', detail: 'Tweezers curl fine silver threads into spirals, petals, and herringbone grids nested tightly inside.' },
      { title: 'Soldering & Brightening', detail: 'Micro-soldering locks every curl seamlessly before traditional polishing restores luminous silver sheen.' }
    ],
    authenticity: 'Look for crisp open-air geometry, symmetrical curls, and lightweight comfort — authentic Tarakasi feels delicate yet resilient.',
    care: 'Keep sealed in anti-tarnish zip pouches away from humidity. Buff lightly with a soft silver polishing cloth when needed.',
    artisanNote: 'Over 500 years of silver-filigree mastery earned Cuttack Tarakasi its Geographical Indication tag in 2024.',
    artisanProfile: {
      community: 'Cuttack Silver Filigree Smiths',
      experience: '10–35+ years in fine wirework',
      tools: 'Steel draw-plates, jewelers’ tweezers, micro blow-pipe, polishing brush',
      skills: ['Hair-Thin Wire Drawing', 'Frame Shaping', 'Spiral Lace Filling', 'Micro-Soldering'],
      howCreated: 'Pure silver bars are drawn repeatedly until whisper-thin; smiths curl hundreds of lace spirals inside shaped frames and fuse every tiny joint cleanly over a pinpoint flame.'
    }
  },
  {
    id: 'aranmula-kannadi',
    name: 'Aranmula Kannadi',
    subtitle: 'Hand-cast alloy metal mirror with crystal-clear reflection',
    category: 'metalwork',
    categoryLabel: 'Metal Crafts',
    region: 'south',
    regionLabel: 'South India',
    state: 'Kerala',
    cluster: 'Aranmula, Pathanamthitta',
    giTag: true,
    giYear: '2004',
    featured: false,
    image: 'assets/aranmula-kannadi.svg',
    fallbackGradient: 'linear-gradient(135deg, #1A2E25 0%, #29483B 55%, #C99A3B 100%)',
    materials: 'Secret copper-tin alloy & river clay molds',
    craftTime: '7 – 14 days per mirror',
    priceRange: '₹2,400 – ₹28,000',
    motifs: ['Valkannadi Crest', 'Temple Stand', 'Floral Brass Frame', 'Lotus Finial'],
    story: 'Unlike ordinary glass mirrors that reflect from behind glass, Kerala’s Aranmula Kannadi is a front-surface metal mirror cast from a closely guarded family alloy of copper and tin. Hand-polished for days with velvet and rice-husk ash, it eliminates secondary glare.',
    history: 'Dating back centuries to the Parthasarathy temple artisan guild of Aranmula in Kerala, this front-surface metal mirror remains one of the world’s rarest unbroken metallurgical craft secrets.',
    tradition: 'Only a handful of hereditary Vishwakarma families cast the secret copper-tin alloy inside Pamba river-clay molds and polish each disc by hand with velvet and oil for flawless reflection.',
    culturalImportance: 'Treasured as one of Kerala’s eight auspicious items (Ashtamangalya) during Vishu and weddings, Aranmula Kannadi is believed to invite clarity, fortune, and timeless blessing into a home.',
    process: [
      { title: 'Clay Mold Making', detail: 'Fine alluvial silt from the Pamba river banks shapes a two-part hollow oval mold.' },
      { title: 'Alloy Pouring', detail: 'A precise secret ratio of copper and tin is melted and poured slowly into the kiln-fired mold.' },
      { title: 'Fine Polishing', detail: 'Artisans rub the dark metallic disc for hours with burlap, velvet, and natural oil until mirror-bright.' },
      { title: 'Brass Frame Mounting', detail: 'The finished oval disc is secured inside an ornate hand-cast brass flame frame.' }
    ],
    authenticity: 'Touch a fingertip lightly to the surface: a true Aranmula metal mirror shows zero gap between your finger and its reflection.',
    care: 'Always handle by the brass frame and wipe gently with a clean dry velvet cloth. Never use glass sprays or abrasive powders.',
    artisanNote: 'Historically kept as one of Kerala’s eight auspicious Vishu items (Ashtamangalya), the craft became the first product from Kerala to receive a GI tag.',
    artisanProfile: {
      community: 'Aranmula Vishwakarma Metalworkers',
      experience: '15–45+ years guarding family alloys',
      tools: 'Pamba river-clay molds, crucible furnace, velvet & rice-husk ash polishers',
      skills: ['Secret Alloy Blending', 'Clay Mold Casting', 'Hand Mirror Polishing', 'Brass Frame Casting'],
      howCreated: 'Hereditary masters melt copper and tin in an exact family ratio inside river-clay molds, then polish the dark metal disc patiently for days with velvet and ash until crystal clear.'
    }
  },
  {
    id: 'tanjore-painting',
    name: 'Thanjavur Painting',
    subtitle: '22k gold-foil sacred art inlaid with embossed gesso & gems',
    category: 'painting',
    categoryLabel: 'Paintings',
    region: 'south',
    regionLabel: 'South India',
    state: 'Tamil Nadu',
    cluster: 'Thanjavur',
    giTag: true,
    giYear: '2007',
    featured: false,
    image: 'assets/tanjore-painting.svg',
    fallbackGradient: 'linear-gradient(135deg, #4A1A16 0%, #75251E 55%, #D6A43A 100%)',
    materials: 'Jackfruit wood plank, chalk gesso, 22k gold leaf & stones',
    craftTime: '15 – 40 days per artwork',
    priceRange: '₹3,200 – ₹45,000+',
    motifs: ['Prabhavali Arch', 'Sacred Lotus', 'Silk Curtains', 'Temple Pillars'],
    story: 'Flourishing under the Maratha Nayaka courts of Thanjavur in Tamil Nadu, this luminous classical painting tradition layers rich mineral hues beside raised limestone gesso reliefs wrapped in genuine 22-karat gold foil and uncut glass gems.',
    history: 'Emerging in the late 16th century under Thanjavur’s Nayaka rulers and flourishing under Maratha patronage, classical Tanjore painting fused temple mural traditions with luminous gold-leaf iconography.',
    tradition: 'Painters stretch cotton over seasoned jackfruit wood, sculpt raised arches from limestone chalk gesso, press delicate 22k gold foil around embedded Jaipur glass stones, and paint rich mineral drapery.',
    culturalImportance: 'Often placed at the heart of South Indian home shrines, Thanjavur paintings preserve Tamil Nadu’s temple iconography, classical music heritage, and devotional storytelling in shimmering gold.',
    process: [
      { title: 'Board & Cloth Base', detail: 'Cotton canvas is adhered tightly to a seasoned wooden plank and smoothed with fine chalk paste.' },
      { title: 'Sketch & Gem Inlay', detail: 'Sacred arches and pillars are sketched and studded with sparkling Jaipur glass stones.' },
      { title: 'Relief Gesso & Gold Leaf', detail: 'Thick lime paste (muck) builds crisp 3D arches before delicate sheets of 22k gold foil are pressed on.' },
      { title: 'Classical Painting', detail: 'Deep crimson, emerald, and indigo pigments complete expressive drapery and soft shading.' }
    ],
    authenticity: 'Inspect the gold surfaces at a gentle angle: real Thanjavur gold foil emits a warm soft glow across raised contours rather than flat plastic shine.',
    care: 'Keep framed behind glass out of direct afternoon sun and moisture. Dust the wooden frame softly with a dry microfiber cloth.',
    artisanNote: 'Many master workshops along Thanjavur’s historic streets trace their artistic lineage back to the grand Chola and Nayaka temple murals.',
    artisanProfile: {
      community: 'Thanjavur Classical Painters & Gilders',
      experience: '10–38+ years of gold-foil iconography',
      tools: 'Jackfruit wood planks, chalk gesso cone, 22k gold leaf pad, fine sable brushes',
      skills: ['Gesso Relief Sculpting', '22k Gold-Foil Gilding', 'Gem Inlaying', 'Mineral Shading'],
      howCreated: 'Artisans mount cotton on seasoned wood, build raised arches from limestone chalk paste, press luminous 22k gold leaf over Jaipur stones, and finish drapery with jewel-toned pigments.'
    }
  }
];

window.HANDIVA_GUIDE = {
  lessons: [
    {
      icon: '🏛️',
      level: '2 min read',
      title: 'Why Handicrafts Define Regions',
      summary: 'Indian crafts evolved from local geography — silk flourishes along misty river valleys, quartz pottery thrives in desert Jaipur, bamboo dominates rainforest Northeast, and river-clay sculpting shapes Bengal.',
      takeaway: 'Every material tells you the climate, soil, and history of its birthplace.'
    },
    {
      icon: '🧵',
      level: '2 min read',
      title: 'Handloom vs. Machine-Made',
      summary: 'On a wooden handloom, artisans throw shuttles by hand, leaving slight charming variations and tidy floating threads on the reverse. Machine-made cloth repeats identically and feels uniformly slick.',
      takeaway: 'Flip the textile over — organic texture on the back is the signature of human hands.'
    },
    {
      icon: '🌿',
      level: '2 min read',
      title: 'Natural Dyes & Earth Pigments',
      summary: 'Traditional artisans color cloth and paper using indigo leaves, madder root, pomegranate peel, turmeric, iron rust, and soot. Unlike synthetic dyes, plant colors age gently into softer, richer tones.',
      takeaway: 'Natural Ajrakh and Madhubani hues carry warmth and subtle earthiness rather than neon glare.'
    },
    {
      icon: '🎨',
      level: '3 min read',
      title: 'Storytelling Through Folk Art',
      summary: 'From Bihar’s double-line Madhubani court paintings to Tamil Nadu’s gold-foiled Thanjavur works, traditional Indian art records epics, seasons, weddings, nature, and village prayers.',
      takeaway: 'Patterns like lotus, fish, peacock, and tree of life carry symbols of luck and harmony.'
    }
  ],
  quiz: [
    {
      question: 'Which famous Jaipur craft is made from crushed quartz stone instead of clay?',
      options: ['Bankura Terracotta', 'Jaipur Blue Pottery', 'Aranmula Kannadi'],
      answer: 1,
      explain: 'Jaipur Blue Pottery uses powdered quartz, glass, gum, and fuller’s earth — with no clay at all!'
    },
    {
      question: 'From which Indian state does the Aranmula Kannadi metal mirror originate?',
      options: ['Kerala', 'Rajasthan', 'Assam'],
      answer: 0,
      explain: 'Aranmula Kannadi is cast from a secret copper-tin alloy by hereditary families in Kerala.'
    },
    {
      question: 'What does “Cire Perdue” mean in Dhokra brass craft?',
      options: ['Silver wire inlay', 'Lost-wax casting', 'Natural indigo dyeing'],
      answer: 1,
      explain: 'Dhokra artisans wrap beeswax threads over clay cores; molten brass melts the wax out to create a one-of-a-kind sculpture.'
    },
    {
      question: 'Which naturally golden silk comes uniquely from the valleys of Assam?',
      options: ['Kanjeevaram Silk', 'Banarasi Silk', 'Assam Muga Silk'],
      answer: 2,
      explain: 'Muga silk gets its warm honey-gold shimmer naturally from wild silkworms feeding on Assam’s Som trees.'
    }
  ],
  giFacts: [
    {
      title: 'What is a GI Tag?',
      text: 'A Geographical Indication (GI) tag legally certifies that a craft comes from a specific Indian region and follows authentic traditional techniques.'
    },
    {
      title: 'Why It Matters',
      text: 'It shields heritage artisan communities from factory knock-offs and helps travelers identify genuine handmade craft directly from its birthplace.'
    },
    {
      title: 'How to Verify',
      text: 'Look for the official GI logo or Silk Mark label when buying heirloom textiles like Banarasi, Kanjeevaram, Pashmina, or Muga silk.'
    }
  ],
  glossary: [
    {
      term: 'Zari',
      origin: 'North & South India',
      definition: 'Fine thread traditionally crafted from pure silver coated in gold, wound around silk core yarn to weave luminous brocades.'
    },
    {
      term: 'Korvai',
      origin: 'Tamil Nadu',
      definition: 'A two-weaver interlocking method that joins solid contrast borders seamlessly to a silk saree body.'
    },
    {
      term: 'Cire Perdue',
      origin: 'Central & East India',
      definition: '“Lost-wax” casting used in Dhokra craft, where molten brass replaces carved beeswax inside a one-time clay mold.'
    },
    {
      term: 'Resist Printing',
      origin: 'Gujarat & Rajasthan',
      definition: 'Stamping lime, clay, or wax paste onto cloth so dye only colors the untouched fibers, creating crisp layered motifs.'
    },
    {
      term: 'Sozni',
      origin: 'Kashmir',
      definition: 'Ultra-fine needle embroidery executed so cleanly on Pashmina that patterns appear almost identical on front and back.'
    },
    {
      term: 'Kachni & Bharni',
      origin: 'Bihar',
      definition: 'Two classic Madhubani styles: Kachni uses tight delicate line-hatching, while Bharni fills motifs with bold flat natural colors.'
    }
  ],
  careTips: [
    { icon: '☀️', title: 'Keep Out of Direct Sun', text: 'Natural indigo, madder, turmeric, and folk paintings stay vibrant longest in gentle indirect light.' },
    { icon: '🧵', title: 'Store Silks in Cotton', text: 'Breathable unbleached muslin prevents zari oxidation and lets heirloom weaves rest without trapping moisture.' },
    { icon: '💧', title: 'Gentle Hand Care', text: 'Natural dyes and quartz pottery prefer cool water, mild soap, and patience over harsh machine cycles.' },
    { icon: '🤝', title: 'Buy From Clusters', text: 'Supporting verified cooperatives and master-artisan collectives keeps younger generations invested in traditional skills.' }
  ]
};
