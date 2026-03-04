export type NavigationItem = {
  href: string;
  label: string;
};

export type ServiceItem = {
  name: string;
  summary: string;
  details: string;
};

export type BarberProfile = {
  name: string;
  title: string;
  bio: string;
  specialties: string[];
};

export type GalleryShot = {
  title: string;
  style: string;
  note: string;
};

export type HourBlock = {
  days: string;
  hours: string;
};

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
    { href: "/visit", label: "Visit" },
  ] satisfies NavigationItem[],
  links: {
    booksyBusiness: "https://booksy.com/en-us/dl/show-business/1482098",
    queueLanding: "https://thechopshopwatsonville.com/",
    queueJoin: "https://thechopshopwatsonville.com/join",
    queueKiosk: "https://thechopshopwatsonville.com/kiosk",
    queueStaff: "https://thechopshopwatsonville.com/staff",
    queueDisplay: "https://thechopshopwatsonville.com/display",
    map: "https://maps.google.com/?q=501b+Main+St+Watsonville+CA+95076",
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
  valuePoints: [
    "Book your spot in seconds on Booksy",
    "Walk-ins welcome — join the queue from your phone",
    "Six barbers, six styles, one standard",
  ],
  services: [
    {
      name: "Precision Haircut",
      summary: "Modern or classic cut shaped to your head profile.",
      details: "Includes consultation, clipper and shear work, and detailed finishing.",
    },
    {
      name: "Skin Fade & Blend",
      summary: "Tight transitions with clean graduation and edge control.",
      details: "Ideal for low, mid, or high fades with clean symmetry throughout.",
    },
    {
      name: "Beard Sculpt",
      summary: "Line-up and bulk control with face-shape balance.",
      details: "Focused beard detailing for a crisp finish without harsh lines.",
    },
    {
      name: "Kids & Teen Cuts",
      summary: "Age-appropriate cuts with polished, durable shape.",
      details: "Built for school and sports routines while staying easy to maintain.",
    },
    {
      name: "Line-Up Refresh",
      summary: "Quick cleanup for edges, neckline, and overall shape.",
      details: "Perfect between full services to keep your look fresh.",
    },
    {
      name: "Occasion Styling",
      summary: "Sharper finish for weddings, events, and photo days.",
      details: "Extra detailing and product styling for camera-ready structure.",
    },
  ] satisfies ServiceItem[],
  barbers: [
    {
      name: "Gavino",
      title: "Master Barber",
      bio: "Known for balanced blends and structured shapes that grow out clean.",
      specialties: ["Tapers", "Classic cuts"],
    },
    {
      name: "Danny",
      title: "Fade Specialist",
      bio: "Focused on skin fades and smooth transitions with strong line work.",
      specialties: ["Skin fades", "Sharp line-ups"],
    },
    {
      name: "Barney",
      title: "Style Barber",
      bio: "Mixes modern trends with reliable everyday cuts for all textures.",
      specialties: ["Textured crops", "Modern styling"],
    },
    {
      name: "David",
      title: "Detail Barber",
      bio: "Precision-driven barbering with a strong eye for symmetry and flow.",
      specialties: ["Razor detailing", "Beard shaping"],
    },
    {
      name: "Nacho",
      title: "Blend Artist",
      bio: "Clean transitions and natural profiles tailored to head shape.",
      specialties: ["Mid fades", "Natural blends"],
    },
    {
      name: "Adrian",
      title: "Cut & Groom",
      bio: "Versatile cut-and-beard work with a calm, consistent chair presence.",
      specialties: ["Combo services", "Maintenance trims"],
    },
  ] satisfies BarberProfile[],
  galleryPlan: [
    {
      title: "Drop Fade Texture",
      style: "High contrast",
      note: "Sharp transitions and zero patchiness, every time.",
    },
    {
      title: "Clean Beard Shape",
      style: "Sculpted",
      note: "Cheekline and neck dialed in to match your face.",
    },
    {
      title: "Kids Cut Precision",
      style: "Natural",
      note: "Clean cuts the kids actually like wearing.",
    },
    {
      title: "Classic Taper",
      style: "Timeless",
      note: "The kind of cut that looks just as good growing out.",
    },
    {
      title: "Line-Up Refresh",
      style: "Crisp",
      note: "Quick edge cleanup to keep your look tight between visits.",
    },
    {
      title: "Event Finish",
      style: "Premium",
      note: "Wedding, graduation, or big night — we'll make sure you're ready.",
    },
  ] satisfies GalleryShot[],
};

export const structuredData = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: siteContent.businessName,
  url: "https://thechopshopwatsonville.com",
  telephone: siteContent.location.phoneLabel,
  address: {
    "@type": "PostalAddress",
    streetAddress: "501b Main St",
    addressLocality: "Watsonville",
    addressRegion: "CA",
    postalCode: "95076",
    addressCountry: "US",
  },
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
};
