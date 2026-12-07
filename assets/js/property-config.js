/* =========================================================================
   DAFFODIL RESIDENCY: DEMO CONTENT CONFIG
   -------------------------------------------------------------------------
   Every piece of property content on landing.html comes from this file.
   To reuse the template for another property, edit this object only.

   Source of demo content:
   https://thegreatproperty.com/property/daffodil-residency-condominium-alam-suria-puncak-alam/

   Deliberately NOT shown (unverified or contradictory on the source page):
   selling price, completion / year built, developer name, tenure.
   ========================================================================= */

const IMG = "assets/images/daffodil/";

/* Image helper: sm = up to 800px wide, lg = larger copy (optional). w/h = intrinsic size of sm. */
const image = (name, w, h, alt, caption, hasLarge = false) => ({
  sm: `${IMG}${name}-sm.jpg`,
  lg: hasLarge ? `${IMG}${name}-lg.jpg` : null,
  w, h, alt, caption
});

window.PROPERTY = {
  name: "Daffodil Residency",
  wordmark: "DAFFODIL RESIDENCY",
  type: "Condominium",
  location: {
    short: "Alam Suria · Puncak Alam",
    full: "Alam Suria, Puncak Alam, Selangor",
    mapQuery: "Daffodil Residency, Alam Suria, Bandar Puncak Alam, Selangor"
  },
  pricing: "Contact for Latest Pricing",

  /* ---- Agent contact ----
     demoMode: true  → WhatsApp buttons open a demo notice (no chat is opened).
     demoMode: false → WhatsApp buttons open https://wa.me/<number> with the prefilled message.
     NUMBER TO CONFIRM: +6017-976 0072 is the sales line shown on the source listing;
     it is not confirmed as the WhatsApp number. */
  contact: {
    demoMode: true,
    whatsappNumber: "60179760072",
    whatsappDisplay: "+6017-976 0072",
    agentLabel: "Property consultant",
    whatsappMessage: "Hi, I'm interested in Daffodil Residency, Alam Suria, Puncak Alam. Could you share the latest pricing, promotions and available units?"
  },

  nav: [
    {label: "Overview", target: "overview"},
    {label: "Facilities", target: "facilities"},
    {label: "Gallery", target: "gallery"},
    {label: "Floor Plan", target: "floor-plan"},
    {label: "Location", target: "location"}
  ],
  navCta: "Enquire Now",

  hero: {
    eyebrow: "ALAM SURIA · PUNCAK ALAM",
    headline: "A Better Way to Call",
    headlineAccent: "Home.",
    sub: "Discover comfortable, connected living at Daffodil Residency.",
    facts: ["850 sq ft", "3 Bedrooms", "2 Bathrooms"],
    primaryCta: "Explore Property",
    secondaryCta: "WhatsApp an Agent",
    image: image("exterior", 800, 451, "Daffodil Residency condominium tower and entrance at dusk, artist's impression", "Daffodil Residency, artist's impression", true)
  },

  intro: {
    eyebrow: "Overview",
    headline: "A Home Designed Around Everyday Living",
    body: [
      "Discover a practical residential setting with thoughtfully arranged spaces for everyday comfort. Explore the home, facilities and surrounding neighbourhood at Daffodil Residency.",
      "A low-density development of 354 residential units, with a layout planned for families: three bedrooms, two bathrooms and two car parks."
    ],
    image: image("living-hall", 800, 1067, "Show unit living hall with sofa, feature wall and balcony doors", "Living hall"),
    detailImage: image("dining-hall", 720, 1280, "Show unit dining table set beneath pendant lights", "Dining hall")
  },

  highlights: {
    eyebrow: "At a glance",
    headline: "The Essentials, Clearly.",
    items: [
      {icon: "area", value: "850", unit: "sq ft", label: "Built-up area"},
      {icon: "bed", value: "3", label: "Bedrooms"},
      {icon: "bath", value: "2", label: "Bathrooms"},
      {icon: "car", value: "2", label: "Car parks", note: "Selected units: 3"},
      {icon: "building", value: "354", label: "Residential units"},
      {icon: "shield", value: "Gated & Guarded", label: "Security feature", isText: true}
    ]
  },

  facilities: {
    eyebrow: "Facilities & lifestyle",
    headline: "Spaces to Enjoy, Moments to Make",
    intro: "Shared facilities for swimming, play and fitness are part of everyday life at Daffodil Residency.",
    featured: [
      {title: "Swimming Pool", text: "A poolside setting beside the residents' clubhouse.", image: image("pool", 800, 546, "Swimming pool and clubhouse, artist's impression", "Swimming pool, artist's impression", true), credit: "Artist's impression"},
      {title: "Playground & Badminton Court", text: "Open-air play and sports areas within the development.", image: image("facilities", 800, 803, "Children's playground and badminton courts, artist's impression", "Playground and badminton courts, artist's impression", true), credit: "Artist's impression"}
    ],
    more: [
      {icon: "gym", title: "Gymnasium"},
      {icon: "jacuzzi", title: "Jacuzzi"},
      {icon: "hall", title: "Multipurpose Hall"},
      {icon: "shield", title: "Gated & Guarded"}
    ]
  },

  gallery: {
    eyebrow: "Interior gallery",
    headline: "A Closer Look Inside",
    intro: "Show unit interiors styled to illustrate the layout. Select any image to view it larger.",
    note: "Show unit images are for reference only. Furnishings and finishes are not included in the sale unless confirmed by the agent.",
    /* layout: "feature" (2×2), "tall" (1×2), "wide" (2×1). Order is tuned for the desktop mosaic. */
    images: [
      {...image("living-hall-view", 800, 450, "Open-plan living area with TV feature wall and dining beyond", "Living hall", true), layout: "feature"},
      {...image("kitchen", 800, 1067, "Kitchen with white cabinets and an orange retro refrigerator", "Kitchen"), layout: "tall"},
      {...image("master-bedroom", 800, 1067, "Master bedroom with upholstered headboard and wardrobe", "Master bedroom"), layout: "tall"},
      {...image("dining-area", 800, 1067, "Dining area with marble table and linear pendant light", "Dining area"), layout: "tall"},
      {...image("master-bedroom-view", 800, 450, "Master bedroom view towards the walk-in wardrobe", "Master bedroom", true), layout: "wide"},
      {...image("balcony", 800, 1067, "Balcony with lounge chair overlooking greenery", "Balcony"), layout: "tall"},
      {...image("bedroom-3", 800, 450, "Third bedroom styled as a study with daybed and desk", "Bedroom 3", true), layout: "wide"},
      {...image("bedroom-2", 800, 1067, "Second bedroom styled as a child's room", "Bedroom 2"), layout: ""},
      {...image("bathroom", 800, 450, "Bathroom with round mirror and walk-in shower", "Bathroom", true), layout: "wide"},
      {...image("bathroom-2", 800, 1067, "Second bathroom with vanity and shower", "Bathroom 2"), layout: ""}
    ]
  },

  floorPlan: {
    eyebrow: "Floor plan",
    headline: "A Layout That Makes Sense",
    intro: "A practical plan that separates the living spaces from the bedrooms, with a balcony off the living area and a yard beside the kitchen.",
    image: {...image("floor-plan", 1280, 670, "Floor plan of the 850 sq ft unit showing living, dining, kitchen, yard, balcony, three bedrooms and two bathrooms", "850 sq ft layout, artist's impression"), sm: `${IMG}floor-plan-lg.jpg`},
    stats: [
      {value: "850", label: "sq ft built-up"},
      {value: "3", label: "Bedrooms"},
      {value: "2", label: "Bathrooms"}
    ],
    rooms: ["Living & dining", "Kitchen & yard", "Balcony", "Master bedroom", "2 further bedrooms", "2 car parks"],
    disclaimer: "Floor plan is an artist's impression for illustration purposes only."
  },

  locationSection: {
    eyebrow: "Location & connectivity",
    headline: "Connected to What Matters",
    intro: "Set in the established Alam Suria neighbourhood of Puncak Alam, with rail, road, education and daily needs close by.",
    places: [
      {icon: "train", name: "ECRL Puncak Alam Station", detail: "Upcoming station on the East Coast Rail Link", tag: "Approx. 1.3 km"},
      {icon: "train", name: "Gombak Integrated Terminal", detail: "Reachable via the upcoming ECRL line, linking to the LRT network", tag: "Upcoming"},
      {icon: "road", name: "LATAR Highway", detail: "New LATAR access serving the area", tag: "Road access"},
      {icon: "school", name: "UiTM Puncak Alam", detail: "University campus in Puncak Alam", tag: "Nearby"},
      {icon: "shop", name: "Commercial area", detail: "Shops, restaurants and daily needs next to the development", tag: "Adjacent"}
    ],
    note: "Distances are approximate. ECRL Puncak Alam Station is not yet operational. Please verify details with the appointed agent."
  },

  enquiry: {
    eyebrow: "Enquire",
    headline: "Your Next Chapter Starts Here.",
    body: "Interested in Daffodil Residency? Get in touch with our property consultant to enquire about the latest pricing, promotions and available units.",
    cta: "Request More Information",
    success: "Thank you! This is a demo enquiry form. Contact the agent directly on WhatsApp to continue."
  },

  footer: {
    disclaimer: "Property information shown is for demonstration purposes and should be verified with the appointed agent.",
    imageCredit: "Images: artist's impressions and show unit photography from the property listing."
  }
};
