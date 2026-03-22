// Mock data for Megha Bakes website

export const menuItems = {
  bentoWholeCakes: [
    {
      id: 1,
      name: "Vanilla Cake",
      price: "₹450/half kilo",
      image: "https://images.unsplash.com/photo-1627308595171-d1b5d67129c4",
      description: "Classic vanilla cake with your choice of cream"
    },
    {
      id: 2,
      name: "Red Velvet Cake",
      price: "₹580/half kilo",
      image: "https://images.unsplash.com/photo-1719257795427-45f8f2d3a02f",
      description: "Rich red velvet with cream cheese frosting"
    },
    {
      id: 3,
      name: "Chocolate Cake",
      price: "₹500/half kilo",
      image: "https://images.unsplash.com/photo-1694067609280-5837ebf9e64f",
      description: "Decadent chocolate cake for chocolate lovers"
    },
    {
      id: 4,
      name: "Triple Chocolate with Nuts",
      price: "₹680/half kilo",
      image: "https://images.unsplash.com/photo-1651346851254-a1c60422b0d7",
      description: "Three layers of chocolate with crunchy nuts"
    },
    {
      id: 5,
      name: "Brownie Base Cake",
      price: "₹600/half kilo",
      image: "https://images.unsplash.com/photo-1636743715220-d8f8dd900b87",
      description: "Fudgy brownie base with creamy frosting"
    }
  ],

  creamOptions: [
    { name: "Butter Cream", price: "₹80 extra" },
    { name: "Whipping Cream", price: "Included" }
  ],

  smallItems: [
    {
      id: 6,
      name: "Cupcakes",
      price: "₹50/piece",
      image: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7",
      description: "Freshly baked cupcakes in various flavors"
    },
    {
      id: 7,
      name: "Brownies",
      price: "₹60/piece",
      image: "https://images.unsplash.com/photo-1606313564573-104197cf8f91",
      minOrder: "Minimum order of 6",
      description: "Fudgy, rich chocolate brownies"
    },
    {
      id: 8,
      name: "Brookie",
      price: "₹80/piece",
      image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d",
      minOrder: "Minimum order of 6",
      description: "Half brownie, half cookie perfection"
    }
  ],

  specialtyBoxes: [
    {
      id: 9,
      name: "Tiramisu Box",
      price: "₹120/box",
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9",
      description: "Classic Italian tiramisu in a convenient box"
    },
    {
      id: 10,
      name: "Tres Leches",
      price: "₹90/box",
      image: "https://images.unsplash.com/photo-1639744211487-b27e3551b07c",
      description: "Three milk soaked sponge cake"
    },
    {
      id: 11,
      name: "Strawberry Cheesecake",
      price: "₹160/box",
      image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50",
      description: "Creamy cheesecake with fresh strawberries"
    },
    {
      id: 12,
      name: "Biscoff Cheesecake",
      price: "₹140/box",
      image: "https://images.unsplash.com/photo-1702925614886-50ad13c88d3f",
      description: "Cheesecake with Biscoff cookie crunch"
    },
    {
      id: 13,
      name: "Chocolate Cheesecake",
      price: "₹130/box",
      image: "https://images.unsplash.com/photo-1694067609280-5837ebf9e64f",
      description: "Rich chocolate cheesecake"
    },
    {
      id: 14,
      name: "Blueberry Cheesecake",
      price: "₹180/box",
      image: "https://images.unsplash.com/photo-1702925614886-50ad13c88d3f",
      description: "Cheesecake topped with fresh blueberries"
    },
    {
      id: 15,
      name: "Caramel Pudding",
      price: "₹140/box",
      image: "https://images.unsplash.com/photo-1610360147031-26a1d395726e",
      description: "Silky smooth caramel pudding"
    },
    {
      id: 16,
      name: "Strawberry Chocolate Box",
      price: "₹220/box",
      image: "https://images.unsplash.com/photo-1603532648955-039310d9ed75",
      description: "Chocolate covered strawberries and treats"
    },
    {
      id: 17,
      name: "Dream Cake",
      price: "₹380/box",
      image: "https://images.unsplash.com/photo-1654660550161-96248d135b4a",
      description: "Signature dream cake with layers of joy"
    }
  ],

  buns: [
    {
      id: 18,
      name: "Chocolate Bambolonis",
      price: "₹80/piece",
      image: "https://images.unsplash.com/photo-1702742322469-36315505728f",
      minOrder: "Minimum order of 4",
      description: "Italian filled donuts with chocolate"
    },
    {
      id: 19,
      name: "Vanilla Bambolonis",
      price: "₹75/piece",
      image: "https://images.unsplash.com/photo-1702742322469-36315505728f",
      minOrder: "Minimum order of 4",
      description: "Italian filled donuts with vanilla cream"
    },
    {
      id: 20,
      name: "Korean Buns",
      price: "₹60/bun",
      image: "https://images.unsplash.com/photo-1659352000773-db010210946c",
      description: "Soft Korean-style sweet buns"
    },
    {
      id: 21,
      name: "Cream Buns",
      price: "₹50/bun",
      image: "https://images.unsplash.com/photo-1659352000773-db010210946c",
      description: "Classic cream-filled buns"
    }
  ]
};

export const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    rating: 5,
    review: "Absolutely loved the red velvet cake! So moist and delicious. Perfect for my daughter's birthday.",
    date: "2 weeks ago"
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    rating: 5,
    review: "The brownies are to die for! Ordered a dozen and they were gone in minutes. Highly recommend!",
    date: "1 month ago"
  },
  {
    id: 3,
    name: "Ananya Mehta",
    rating: 5,
    review: "Beautiful custom fondant cake for our anniversary. Everyone asked where we got it from. Thank you Megha Bakes!",
    date: "3 weeks ago"
  },
  {
    id: 4,
    name: "Vikram Singh",
    rating: 5,
    review: "The tiramisu is authentic and delicious. Tastes just like the one I had in Italy!",
    date: "1 week ago"
  },
  {
    id: 5,
    name: "Sneha Patel",
    rating: 5,
    review: "Best cupcakes in town! Fresh, fluffy and not too sweet. My go-to for parties.",
    date: "2 months ago"
  },
  {
    id: 6,
    name: "Arjun Reddy",
    rating: 5,
    review: "The chocolate cake with nuts is heavenly! Rich, decadent and worth every penny.",
    date: "3 weeks ago"
  }
];

// ⚠️ UPDATE THESE WITH YOUR REAL DETAILS BEFORE RUNNING
export const contactInfo = {
  phone: "+91 98765 43210",           // ← Your real phone number
  email: "megha@meghabakes.com",      // ← Your real email
  address: "Bangalore, Karnataka",    // ← Your real address
  whatsapp: "+91 98765 43210",        // ← Your WhatsApp number
  instagram: "@meghabakes",           // ← Your Instagram handle
  facebook: "MeghaBakes"              // ← Your Facebook page name
};
