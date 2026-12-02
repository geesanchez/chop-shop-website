export type NavigationItem = {
  href: string;
  label: string;
};

export type ServiceItem = {
  name: string;
  summary: string;
  details: string;
  price: string;
};

export type BarberProfile = {
  name: string;
  title: string;
  years?: number;
  specialties?: string[];
  bio?: string;
  photo?: string;
  booksyName?: string;
  booksyUrl?: string;
  walkInAndShopBookings?: boolean;
};

export type HourBlock = {
  days: string;
  hours: string;
};

const queueBaseUrl = (
  process.env.NEXT_PUBLIC_QUEUE_URL || "https://queue.thechopshopwatsonville.com"
).replace(/\/$/, "");

export const siteContent = {
  businessName: "The Chop Shop",
  tagline: "Your neighborhood barbershop on Main St.",
  heroStatement: "Walk in looking good. Walk out looking better.",
  intro:
    "We're a crew of barbers on Main Street in Watsonville doing what we do best — fades, cuts, and lineups. Book ahead on Booksy or just walk in and hop on the queue.",
  navigation: [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/barbers", label: "Barbers" },
    { href: "/gallery", label: "Gallery" },
    { href: "/queue", label: "Walk-In Queue" },
    { href: "/visit", label: "Contact" },
  ] satisfies NavigationItem[],
  links: {
    booksyBusiness: "https://booksy.com/en-us/dl/show-business/1482098",
    queueLanding: `${queueBaseUrl}/`,
    queueJoin: `${queueBaseUrl}/join`,
    queuePrivacy: `${queueBaseUrl}/privacy`,
    queueTerms: `${queueBaseUrl}/terms`,
    instagram: "https://www.instagram.com/the_chopshop_barbershop_/",
    map: "https://www.google.com/maps/search/?api=1&query=The+Chop+Shop+Barbershop+501b+Main+St+Watsonville+CA+95076",
    phoneHref: "tel:8313191824",
  },
  location: {
    label: "501b Main St, Watsonville CA 95076",
    city: "Watsonville, California",
    phoneLabel: "(831) 319-1824",
  },
  hours: [
    { days: "Tuesday - Friday", hours: "10:00 AM - 6:00 PM" },
    { days: "Saturday", hours: "10:00 AM - 3:00 PM" },
    { days: "Sunday - Monday", hours: "Closed" },
  ] satisfies HourBlock[],
  amenities: [
    "TVs & movies while you wait",
    "Vending machines",
    "ATM on-site",
  ],
  valuePoints: [
    {
      text: "Book your spot in seconds on Booksy",
      href: "/services",
      linkLabel: "View Services & Pricing",
    },
    {
      text: "Walk-ins welcome — join the queue from your phone",
      href: "/queue",
      linkLabel: "See How Walk-Ins Work",
    },
    {
      text: "A crew of barbers with a range of styles",
      href: "/barbers",
      linkLabel: "Meet the Barbers",
    },
  ],
  services: [
    {
      name: "Classic Haircut",
      summary: "Modern or classic cut tailored to your style.",
      details: "Includes consultation, clipper and shear work, and detailed finishing.",
      price: "Starting at $35",
    },
    {
      name: "Skin Fade",
      summary: "Clean fade with smooth transitions at any height.",
      details: "Low, mid, or high fade with precision blending throughout.",
      price: "Starting at $35",
    },
    {
      name: "Beard Trim & Line",
      summary: "Shape-up and detail work for a clean beard.",
      details: "Line-up, trimming, and edge control for a polished finish.",
      price: "Starting at $20",
    },
    {
      name: "The Works (Cut + Beard)",
      summary: "Full haircut and beard service in one sitting.",
      details: "Complete grooming package — head to chin.",
      price: "Starting at $50",
    },
    {
      name: "Hot Towel Shave",
      summary: "Traditional straight razor shave with hot towel.",
      details: "Relaxing shave experience with premium products.",
      price: "Starting at $25",
    },
    {
      name: "Kids Cut (Under 12)",
      summary: "Clean, age-appropriate cut for the little ones.",
      details: "Easy to maintain and built for active kids.",
      price: "Starting at $35",
    },
  ] satisfies ServiceItem[],
  barbers: [
    {
      name: "Gavino",
      title: "Owner / Barber",
      years: 15,
      specialties: ["Fades", "Tapers", "Beard Sculpting"],
      bio: "Built The Chop Shop from the ground up. Watsonville born and raised.",
      booksyName: "Gavino Varela Jr - The Chop Shop",
    },
    {
      name: "Julio",
      title: "Barber",
      years: 10,
      specialties: ["Skin Fades", "Designs", "Lineups"],
      bio: "Known for sharp lineups. If you want details, he's your guy.",
      booksyUrl: "https://booksy.com/en-us/476805_barber-julio-the-chop-shop_barber-shop_134713_watsonville",
    },
    {
      name: "Beto",
      title: "Barber",
      years: 8,
      specialties: ["Classic Cuts", "Tapers", "Beard Trims"],
      bio: "Old school meets new school. Clean cuts every time.",
      photo: "/beto-img.png",
      booksyName: "BetoDBarber @ THE CHOP SHOP",
    },
    {
      name: "Danny",
      title: "Barber",
      years: 6,
      specialties: ["Fades", "Kids' Cuts", "Razor Work"],
      bio: "Great with kids and first-timers. Patient and precise.",
      photo: "/danny-img.png",
      booksyUrl: "https://booksy.com/en-us/61792_danny-the-barber-chop-shop_barber-shop_134713_watsonville",
    },
    {
      name: "Francisco",
      title: "Barber",
      years: 8,
      specialties: ["Fades", "Tapers", "Beard Sculpting"],
      bio: "Precise, looking for every little detail. The magic touch.",
      photo: "/francisco.JPG",
      booksyName: "FF The Barber",
    },
    {
      name: "Nacho",
      title: "Barber",
      years: 5,
      specialties: ["Modern Fades", "Textured Crops", "Lineups"],
      bio: "Always up on the latest trends. Clean and creative.",
      photo: "/nacho-img.png",
      walkInAndShopBookings: true,
    },
    {
      name: "Luis",
      title: "Barber",
      years: 7,
      specialties: ["Skin Fades", "Beard Shaping", "Razor Lines"],
      bio: "Consistent and reliable. Your cut looks the same every visit.",
      walkInAndShopBookings: true,
    },
    {
      name: "Eduardo",
      title: "Barber",
      years: 4,
      specialties: ["Fades", "Tapers", "Hair Designs"],
      bio: "Detail-oriented with a steady hand. Big on clean edges.",
      photo: "/Eduardo-img.JPEG",
      walkInAndShopBookings: true,
    },
    {
      name: "Jose \"Sleepy\"",
      title: "Barber",
      years: 9,
      specialties: ["Fades", "Straight Razor Shaves", "Beard Work"],
      bio: "Don't let the name fool you — sharpest razor in the shop.",
      photo: "/sleepy-img.JPEG",
      booksyName: "Sleepy2Faded",
    },
    {
      name: "Emilio",
      title: "Barber",
      years: 3,
      specialties: ["Fades", "Lineups", "Kids' Cuts"],
      bio: "Youngest on the crew but the skills speak for themselves.",
      photo: "/emilio.JPEG",
      booksyName: "Emilio2Blurry",
    },
    {
      name: "Jesus",
      title: "Barber",
      years: 6,
      specialties: ["Classic Cuts", "Fades", "Beard Trims"],
      bio: "Low-key and consistent. Regulars swear by him.",
      photo: "/jesus-img.JPG",
      walkInAndShopBookings: true,
    },
    {
      name: "Jose",
      title: "Barber",
      years: 5,
      specialties: ["Tapers", "Fades", "Line Work"],
      bio: "Smooth fades, every single time. No shortcuts.",
      photo: "/jose-img.png",
      walkInAndShopBookings: true,
    },
    {
      name: "Adrian",
      title: "Barber",
      years: 4,
      specialties: ["Skin Fades", "Designs", "Textured Cuts"],
      bio: "Creative with the clippers. Loves a challenge.",
      photo: "/adrian-img.png",
      walkInAndShopBookings: true,
    },
    {
      name: "Zeke",
      title: "Barber",
      years: 3,
      specialties: ["Fades", "Tapers", "Lineups"],
      bio: "Hungry to be the best. Improving every day.",
      photo: "/zeke-img.png",
      booksyUrl: "https://booksy.com/en-us/309148_zekedabarber-the-chop-shop_barber-shop_134713_watsonville",
    },
    {
      name: "Edgar",
      title: "Barber",
      booksyUrl: "https://booksy.com/en-us/dl/show-business/554200?utm_medium=c2c_referral",
    },
  ] satisfies BarberProfile[],
};

export const structuredData = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  "@id": "https://thechopshopwatsonville.com/#barbershop",
  name: siteContent.businessName,
  description: siteContent.intro,
  url: "https://thechopshopwatsonville.com",
  telephone: siteContent.location.phoneLabel,
  image: "https://thechopshopwatsonville.com/opengraph-image.jpg",
  priceRange: "$$",
  currenciesAccepted: "USD",
  paymentAccepted: "Cash, Credit Card",
  hasMap: siteContent.links.map,
  address: {
    "@type": "PostalAddress",
    streetAddress: "501b Main St",
    addressLocality: "Watsonville",
    addressRegion: "CA",
    postalCode: "95076",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 36.9103,
    longitude: -121.7569,
  },
  areaServed: [
    "Watsonville",
    "Santa Cruz",
    "Pajaro",
    "Freedom",
    "Aptos",
  ],
  sameAs: [
    siteContent.links.instagram,
    siteContent.links.booksyBusiness,
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "15:00",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Barbershop Services",
    itemListElement: siteContent.services.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.name,
        description: s.summary,
      },
      price: s.price.replace(/[^0-9]/g, ""),
      priceCurrency: "USD",
    })),
  },
};
