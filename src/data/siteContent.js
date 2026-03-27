export const brand = {
  name: "PREMIUM WASH",
  tagline: "Laundry & industrial cleaning across Nigeria",
};

export const vision =
  "To become the most trusted and preferred laundry and industrial cleaning service in Nigeria, delivering exceptional quality, convenience, and hygiene solutions that transform homes, businesses, and communities.";

export const mission =
  "To provide high-quality laundry and industrial cleaning services through modern techniques, reliable service, and attention to detail, ensuring customer satisfaction and hygiene at all times.";

export const about = {
  laundry: {
    title: "Laundry & dry cleaning services",
    body: `We provide professional laundry and dry cleaning services designed to keep your clothes fresh, spotless, and well cared for. Our services include washing, stain removal, ironing, and proper garment handling for everyday wear, uniforms, bedding, and delicate fabrics. We also offer convenient home service with free pick-up and delivery, as well as flexible monthly subscription plans to make your laundry experience easy and stress-free.`,
  },
  industrial: {
    title: "Industrial cleaning services",
    body: `We deliver thorough and reliable industrial cleaning solutions for homes, offices, and large facilities. Our services cover cleaning of houses, schools, plazas, hospitals, airports, factories, and warehouses—both new and existing spaces. We specialize in floor scrubbing, power washing, post-construction cleanup, fumigation, deep cleaning and upholstery cleaning. Our goal is to create clean, safe, and hygienic environments using professional equipment and trained personnel.`,
  },
};

export const servicesLaundry = [
  {
    title: "Laundry",
    body: `Laundry involves washing clothes with water, detergents, and fabric care products to remove dirt, sweat, and stains. It also includes drying, ironing, and folding to give your clothes a neat and ready-to-wear finish.`,
  },
  {
    title: "Dry cleaning",
    body: `Dry cleaning uses special cleaning solutions instead of water to safely clean delicate fabrics like suits, silk, and other sensitive materials that cannot be washed normally.`,
  },
  {
    title: "Ironing and folding",
    body: `Ironing and folding is the process of making clothes neat, smooth, and properly arranged after washing. Ironing uses heat to remove wrinkles and give clothes a clean, polished look. Folding involves arranging clothes neatly so they are easy to store, carry, or wear.`,
  },
  {
    title: "Stain removal",
    body: `Stain removal is getting rid of tough spots on clothes to make them look clean and fresh again.`,
  },
  {
    title: "Free pick-up and delivery",
    body: `We collect your laundry from your location and deliver it back to you, saving you time and effort.`,
  },
  {
    title: "Home services",
    body: `Our team comes directly to your home to handle laundry and cleaning, giving you convenience and comfort.`,
  },
  {
    title: "Monthly subscription",
    body: `Enjoy regular laundry and cleaning services at a fixed monthly fee, making it easy to keep your clothes and home fresh.`,
  },
  {
    title: "Bedding, blanket, and uniform cleaning",
    body: `We specialize in washing and maintaining bedding, blankets, and uniforms, ensuring they are clean, fresh, and hygienic.`,
  },
];

export const servicesIndustrial = [
  {
    title: "Factory and warehouse cleaning",
    body: `We thoroughly clean large workspaces to ensure a safe and organized environment.`,
  },
  {
    title: "Machine and equipment cleaning",
    body: `We clean and maintain industrial machines and equipment for efficiency and longevity.`,
  },
  {
    title: "Floor scrubbing and power wash",
    body: `We deep-clean floors using scrubbing and high-pressure washing techniques.`,
  },
  {
    title: "Disinfection and sanitization",
    body: `We remove germs and bacteria to maintain a hygienic workplace.`,
  },
  {
    title: "Construction cleaning",
    body: `We clean up construction sites, removing dust, debris, and leftover materials.`,
  },
  {
    title: "Fumigation",
    body: `We control pests and insects to protect your facility.`,
  },
  {
    title: "Upholstery cleaning",
    body: `We clean office furniture, chairs, and other fabric surfaces.`,
  },
  {
    title: "Scheduled maintenance",
    body: `We offer regular cleaning plans to keep your facility consistently clean and safe.`,
  },
];

export const contact = {
  email: "premiumwash101@gmail.com",
  phones: ["08132080379", "08076528592"],
  areaNote: "Free pick-up & delivery within Abuja and surrounding areas.",
};

export const social = {
  facebook: {
    label: "Facebook",
    handle: "premium wash",
    href: "https://www.facebook.com/search/top/?q=premium%20wash",
  },
  instagram: {
    label: "Instagram",
    handle: "premiumwas_101",
    href: "https://www.instagram.com/premiumwas_101/",
  },
};

const img = (file) => `${process.env.PUBLIC_URL}/images/${file}`;

export const galleryImages = [
  { src: img("storefront-team.png"), alt: "Premium Wash team at the storefront" },
  { src: img("team-commercial.png"), alt: "Premium Wash staff in a modern commercial space" },
  { src: img("packaged-shirts.png"), alt: "Professionally folded shirts in Premium Wash packaging" },
  { src: img("garment-rack.png"), alt: "Garments ready after professional cleaning" },
  { src: img("industrial-equipment.png"), alt: "Industrial cleaning equipment and team" },
  {
    src: img("heavy-equipment.png"),
    alt: "Floor scrubber, pressure washer, and commercial vacuum",
    rotate: true,
  },
  { src: img("before-after-stairs.png"), alt: "Before and after post-construction stair cleaning" },
  { src: img("upholstery-cleaning.png"), alt: "Professional upholstery cleaning on site" },
  { src: img("supplies-ready.png"), alt: "Organized mops, buckets, and supplies" },
  { src: img("facility-supplies.png"), alt: "Professional laundry and cleaning supplies" },
  { src: img("commercial-deep-clean.png"), alt: "Deep cleaning of lighting in a commercial interior" },
  { src: img("team-uniforms.png"), alt: "Premium Wash team in branded uniforms" },
];

export const heroImage = img("team-commercial.png");
