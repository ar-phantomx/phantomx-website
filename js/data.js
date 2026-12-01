/* =====================================================================
   PHANTOM X: EDIT YOUR CONTENT HERE
   Products and import origins are placeholders. Replace them with your
   real catalog and source countries. No other file needs to change.
   ===================================================================== */

// Your headquarters / warehouse (where the routes on the map end)
window.PX_HQ = { name: "Phantom X HQ, San Diego, CA", lat: 32.72, lng: -117.16 };

// Products. category: "shellfish" | "finfish" | "specialty"
// icon: shrimp | salmon | tuna | snapper | crab | lobster | scallop | octopus | cod
// image (optional): path to a real photo, e.g. "assets/products/shrimp.webp"
window.PX_PRODUCTS = [
  { name: "Mexican Blue Shrimp",   category: "shellfish", icon: "shrimp",  origin: "Mexico",         formats: ["Head-On", "Headless Shell-On", "Peeled & Deveined"], tag: "From Mexico" },
  { name: "Mexican Yellowfin Tuna", category: "finfish",  icon: "tuna",    origin: "Mexico",         formats: ["Loins", "Steaks", "Saku"],    tag: "From Mexico" },
  { name: "Red Snapper",           category: "finfish",   icon: "snapper", origin: "Mexico · Chile", formats: ["Whole", "Fillets", "Portions"], tag: "New" },
  { name: "Mexican Octopus",       category: "specialty", icon: "octopus", origin: "Mexico",         formats: ["Whole", "Tentacles", "Cooked"], tag: "From Mexico" },
  { name: "White Shrimp",      category: "shellfish", icon: "shrimp",  origin: "Ecuador · India",   formats: ["HOSO", "Peeled & Deveined", "IQF"], tag: "Best Seller" },
  { name: "Atlantic Salmon",   category: "finfish",   icon: "salmon",  origin: "Norway · Chile",    formats: ["Fillets", "Portions", "Whole"],      tag: "Premium" },
  { name: "Yellowfin Tuna",    category: "finfish",   icon: "tuna",    origin: "Indonesia · Vietnam", formats: ["Loins", "Steaks", "Saku"],         tag: "Sashimi Grade" },
  { name: "King Crab",         category: "shellfish", icon: "crab",    origin: "Alaska · Norway",   formats: ["Legs & Claws", "Clusters"],          tag: "Wild Caught" },
  { name: "Lobster Tails",     category: "shellfish", icon: "lobster", origin: "Caribbean · Canada", formats: ["Raw Tails", "Whole Cooked"],       tag: "Premium" },
  { name: "Sea Scallops",      category: "shellfish", icon: "scallop", origin: "Canada · Peru",     formats: ["U10", "10/20", "Dry-Packed"],        tag: "Wild Caught" },
  { name: "Octopus",           category: "specialty", icon: "octopus", origin: "Spain · Morocco",   formats: ["Whole", "Tentacles", "Cooked"],      tag: "Chef's Pick" },
  { name: "Atlantic Cod",      category: "finfish",   icon: "cod",     origin: "Norway · Iceland",  formats: ["Loins", "Fillets", "Salted"],        tag: "Wild Caught" }
];

// Import origins shown on the map
window.PX_ORIGINS = [
  { country: "Ecuador",   lat: -2.19,  lng: -79.89, products: ["White Shrimp"] },
  { country: "Mexico",    lat: 23.22,  lng: -106.42, products: ["Mexican Blue Shrimp", "Mexican Yellowfin Tuna", "Red Snapper", "Mexican Octopus"] },
  { country: "Chile",     lat: -41.47, lng: -72.94, products: ["Atlantic Salmon", "Red Snapper"] },
  { country: "Peru",      lat: -5.08,  lng: -81.11, products: ["Sea Scallops"] },
  { country: "Norway",    lat: 62.47,  lng: 6.15,   products: ["Atlantic Salmon", "Atlantic Cod", "King Crab"] },
  { country: "Iceland",   lat: 64.15,  lng: -21.94, products: ["Atlantic Cod"] },
  { country: "Spain",     lat: 42.24,  lng: -8.72,  products: ["Octopus"] },
  { country: "Morocco",   lat: 33.57,  lng: -7.59,  products: ["Octopus"] },
  { country: "India",     lat: 16.51,  lng: 81.52,  products: ["White Shrimp"] },
  { country: "Vietnam",   lat: 10.82,  lng: 106.63, products: ["Yellowfin Tuna"] },
  { country: "Indonesia", lat: -6.10,  lng: 106.88, products: ["Yellowfin Tuna"] },
  { country: "Canada",    lat: 44.65,  lng: -63.57, products: ["Lobster Tails", "Sea Scallops"] },
  { country: "Alaska, USA", lat: 53.89, lng: -166.54, products: ["King Crab"] }
];

// Certifications shown in the "Quality & Cold Chain" section.
// IMPORTANT: only list certifications that you or your suppliers actually hold.
// These are common seafood standards, included as placeholders to confirm or remove.
window.PX_CERTS = [
  // Add real certifications to show this row, e.g. "HACCP", "FDA Registered", "BAP", "MSC", "ASC"
];
