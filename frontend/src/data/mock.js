
// Mock data for Salon Website

export const heroData = {
  headline: "DEFINE YOUR STYLE",
  subheadline: "Where artistry meets precision",
  backgroundImage: "/images/hero-img03.jpg" // Local uploaded image
};

export const servicesData = {
  categories: [
    {
      name: "HAIR",
      services: [
        {
          name: "Haircut & Styling",
          price: "Ask for quote",
          description: "Precision cuts tailored to your face shape and lifestyle.",
          image: "/images/haircut.jpg"
        },
        {
          name: "Smoothening / Straightening / Keratin",
          price: "₹2499",
          description: "Transform your hair with our monsoon offer. Smooth, straight, and frizz-free results.",
          // image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=600"
          image: "/images/womenhairstyle.jpg"

        },
        {
          name: "Kerasmooth / Botox",
          price: "₹5999",
          description: "Premium hair restoration and smoothing treatments for healthy, shiny hair.",
          image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=600"
        }
      ]
    },
    {
      name: "PACKAGES",
      services: [
        {
          name: "Deluxe Pamper Package",
          price: "₹2599",
          description: "Complete rejuvenation including Haircut, Head Massage, Deluxe Pedicure, and Manicure.",
          image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=600"
        }
      ]
    },
    {
      name: "NAILS",
      services: [
        {
          name: "Permanent Nail Extension",
          price: "₹1499",
          description: "Long-lasting, durable, and beautiful nail extensions. Good Nails, Good Mood.",
          image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600"
        }
      ]
    },
    {
      name: "BODY",
      services: [
        {
          name: "Body Polish",
          price: "₹1499",
          description: "Exfoliating and hydrating treatment for smooth, glowing skin.",
          image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600"
        }
      ]
    }
  ]
};

export const videosData = [
  {
    id: 1,
    title: "The Perfect Balayage",
    thumbnail: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1000",
    youtubeId: "dQw4w9WgXcQ"
  },
  {
    id: 2,
    title: "Precision Cutting Masterclass",
    thumbnail: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=1000",
    youtubeId: "dQw4w9WgXcQ"
  },
  {
    id: 3,
    title: "Texture & Volume Secrets",
    thumbnail: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1000",
    youtubeId: "dQw4w9WgXcQ"
  }
];

export const galleryData = [
  {
    id: 1,
    title: "THE BOB",
    image: "https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?q=80&w=800",
    aspectRatio: "portrait"
  },
  {
    id: 2,
    title: "TEXTURED LAYERS",
    image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=800",
    aspectRatio: "landscape"
  },
  {
    id: 3,
    title: "PLATINUM BLONDE",
    image: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?q=80&w=800",
    aspectRatio: "portrait"
  },
  {
    id: 4,
    title: "MODERN PIXIE",
    image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=800",
    aspectRatio: "landscape"
  },
  {
    id: 5,
    title: "COPPER BALAYAGE",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=800",
    aspectRatio: "portrait"
  },
  {
    id: 6,
    title: "SLEEK STRAIGHT",
    image: "https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?q=80&w=800",
    aspectRatio: "landscape"
  }
];

export const testimonialsData = [
  {
    id: 1,
    quote: "The most incredible transformation I've ever experienced. The attention to detail is unmatched.",
    name: "PRIYA SHARMA",
    service: "Balayage Expert",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200"
  },
  {
    id: 2,
    quote: "They truly understand the art of hair. Left feeling like a completely new person.",
    name: "ANANYA PATEL",
    service: "Creative Cut",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200"
  },
  {
    id: 3,
    quote: "World-class service with an eye for what suits you best. Absolutely recommend.",
    name: "MEERA KAPOOR",
    service: "Global Colour",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200"
  }
];

export const locationsData = [
  {
    city: "INDORE",
    address: "Plot no 43, near Mahindra Showroom, Part I, Scheme No 114, Indore, Madhya Pradesh 452010"
  }
];

export const navigationLinks = [
  { name: "SERVICES", href: "#services" },
  { name: "GALLERY", href: "#gallery" },
  { name: "BACKSTAGE", href: "#backstage" },
  { name: "LOCATIONS", href: "#locations" }
];
