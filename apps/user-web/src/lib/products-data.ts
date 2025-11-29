export interface Product {
  id: string
  name: string
  description: string
  longDescription: string
  price: number
  category: string
  image: string
  images: string[]
  benefits: string[]
  ingredients?: string[]
  usage?: string
  size?: string
  inStock: boolean
  featured?: boolean
}

export const productCategories = [
  "All Products",
  "Skincare",
  "Bath & Body",
  "Aromatherapy",
  "Hair Care",
  "Wellness",
  "Gift Sets",
]

export const products: Product[] = [
  {
    id: "1",
    name: "Luxury Lavender Body Oil",
    description: "Nourishing body oil infused with organic lavender essential oil",
    longDescription:
      "Indulge in the ultimate relaxation experience with our Luxury Lavender Body Oil. This premium blend combines organic lavender essential oil with vitamin E-rich carrier oils to deeply nourish and hydrate your skin while promoting a sense of calm and tranquility.",
    price: 45.0,
    category: "Bath & Body",
    image: "/luxury-lavender-body-oil-bottle.jpg",
    images: ["/luxury-lavender-body-oil-bottle.jpg", "/lavender-oil-texture.jpg", "/lavender-flowers-spa.jpg"],
    benefits: [
      "Deeply moisturizes and nourishes skin",
      "Promotes relaxation and reduces stress",
      "Contains natural antioxidants",
      "Non-greasy, fast-absorbing formula",
      "100% organic essential oils",
    ],
    ingredients: ["Organic Lavender Oil", "Jojoba Oil", "Sweet Almond Oil", "Vitamin E", "Rosehip Oil"],
    usage: "Apply to damp skin after bathing. Massage gently in circular motions until absorbed.",
    size: "100ml",
    inStock: true,
    featured: true,
  },
  {
    id: "2",
    name: "Rose Quartz Facial Roller",
    description: "Natural rose quartz stone roller for facial massage and lymphatic drainage",
    longDescription:
      "Elevate your skincare routine with our authentic Rose Quartz Facial Roller. This beautiful tool helps reduce puffiness, improve circulation, and enhance product absorption while providing a cooling, soothing massage experience.",
    price: 38.0,
    category: "Skincare",
    image: "/rose-quartz-facial-roller.jpg",
    images: ["/rose-quartz-facial-roller.jpg", "/facial-roller-in-use.jpg", "/rose-quartz-stone.jpg"],
    benefits: [
      "Reduces puffiness and inflammation",
      "Improves blood circulation",
      "Enhances product absorption",
      "Promotes lymphatic drainage",
      "100% natural rose quartz stone",
    ],
    usage: "Use on clean skin with or without serum. Roll upward and outward from center of face.",
    inStock: true,
    featured: true,
  },
  {
    id: "3",
    name: "Himalayan Salt Bath Soak",
    description: "Detoxifying bath salts with pure Himalayan pink salt and essential oils",
    longDescription:
      "Transform your bath into a spa sanctuary with our Himalayan Salt Bath Soak. Rich in 84 trace minerals, this luxurious blend helps detoxify, relax tired muscles, and leave your skin feeling soft and rejuvenated.",
    price: 32.0,
    category: "Bath & Body",
    image: "/himalayan-pink-salt-bath-soak-jar.jpg",
    images: ["/himalayan-pink-salt-bath-soak-jar.jpg", "/bath-salts-in-water.jpg", "/himalayan-salt-crystals.jpg"],
    benefits: [
      "Detoxifies and purifies skin",
      "Relieves muscle tension and soreness",
      "Contains 84 natural minerals",
      "Promotes deep relaxation",
      "Balances skin pH naturally",
    ],
    ingredients: ["Himalayan Pink Salt", "Epsom Salt", "Lavender Essential Oil", "Eucalyptus Oil", "Rose Petals"],
    usage: "Add 1/2 cup to warm bath water. Soak for 20-30 minutes for optimal benefits.",
    size: "500g",
    inStock: true,
    featured: true,
  },
  {
    id: "4",
    name: "Organic Green Tea Face Serum",
    description: "Anti-aging serum with organic green tea extract and hyaluronic acid",
    longDescription:
      "Revitalize your complexion with our Organic Green Tea Face Serum. This potent formula combines the antioxidant power of green tea with hyaluronic acid to hydrate, brighten, and protect your skin from environmental stressors.",
    price: 58.0,
    category: "Skincare",
    image: "/green-tea-face-serum-bottle.jpg",
    images: ["/green-tea-face-serum-bottle.jpg", "/serum-dropper-texture.jpg", "/green-tea-leaves.png"],
    benefits: [
      "Powerful antioxidant protection",
      "Reduces fine lines and wrinkles",
      "Deeply hydrates and plumps skin",
      "Brightens and evens skin tone",
      "Suitable for all skin types",
    ],
    ingredients: ["Organic Green Tea Extract", "Hyaluronic Acid", "Vitamin C", "Niacinamide", "Aloe Vera"],
    usage: "Apply 2-3 drops to clean face and neck morning and evening. Follow with moisturizer.",
    size: "30ml",
    inStock: true,
    featured: true,
  },
  {
    id: "5",
    name: "Eucalyptus Shower Steamers",
    description: "Aromatherapy shower tablets that release soothing eucalyptus vapors",
    longDescription:
      "Experience the benefits of aromatherapy in your daily shower with our Eucalyptus Shower Steamers. These effervescent tablets release invigorating eucalyptus vapors that help clear sinuses, energize your mind, and create a spa-like atmosphere.",
    price: 24.0,
    category: "Aromatherapy",
    image: "/eucalyptus-shower-steamers.jpg",
    images: ["/eucalyptus-shower-steamers.jpg", "/shower-steamer-dissolving.jpg", "/eucalyptus-leaves.png"],
    benefits: [
      "Clears nasal congestion",
      "Energizes and refreshes",
      "Creates spa-like atmosphere",
      "Long-lasting aromatherapy",
      "6 tablets per box",
    ],
    ingredients: ["Baking Soda", "Citric Acid", "Eucalyptus Essential Oil", "Menthol", "Natural Colorants"],
    usage: "Place one tablet on shower floor away from drain. Let water activate to release vapors.",
    size: "6 pack",
    inStock: true,
  },
  {
    id: "6",
    name: "Coconut & Vanilla Body Butter",
    description: "Rich, whipped body butter with coconut oil and vanilla essence",
    longDescription:
      "Pamper your skin with our luxurious Coconut & Vanilla Body Butter. This rich, whipped formula melts into skin, providing intense hydration and a delicious tropical scent that lingers throughout the day.",
    price: 42.0,
    category: "Bath & Body",
    image: "/coconut-vanilla-body-butter-jar.jpg",
    images: ["/coconut-vanilla-body-butter-jar.jpg", "/body-butter-texture.jpg", "/placeholder.svg?height=600&width=600"],
    benefits: [
      "Intensely moisturizes dry skin",
      "Luxurious whipped texture",
      "Delightful coconut-vanilla scent",
      "Contains nourishing coconut oil",
      "Suitable for all skin types",
    ],
    ingredients: ["Organic Coconut Oil", "Shea Butter", "Vanilla Extract", "Vitamin E", "Cocoa Butter"],
    usage: "Apply generously to body after bathing. Focus on dry areas like elbows and knees.",
    size: "200ml",
    inStock: true,
  },
  {
    id: "7",
    name: "Jade Gua Sha Tool",
    description: "Traditional Chinese jade stone for facial sculpting and massage",
    longDescription:
      "Discover the ancient art of Gua Sha with our authentic Jade Gua Sha Tool. This traditional Chinese beauty tool helps sculpt, lift, and tone facial muscles while promoting circulation and reducing tension.",
    price: 35.0,
    category: "Skincare",
    image: "/placeholder.svg?height=400&width=400",
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    benefits: [
      "Sculpts and lifts facial contours",
      "Reduces facial tension",
      "Improves circulation",
      "Enhances product absorption",
      "100% natural jade stone",
    ],
    usage: "Use on clean skin with facial oil. Gently scrape in upward and outward motions.",
    inStock: true,
  },
  {
    id: "8",
    name: "Aromatherapy Diffuser Blend Set",
    description: "Collection of 6 essential oil blends for home aromatherapy",
    longDescription:
      "Create your perfect sanctuary with our Aromatherapy Diffuser Blend Set. This curated collection includes six expertly crafted essential oil blends designed to promote relaxation, energy, focus, and wellbeing.",
    price: 68.0,
    category: "Aromatherapy",
    image: "/placeholder.svg?height=400&width=400",
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    benefits: [
      "6 unique aromatherapy blends",
      "100% pure essential oils",
      "Promotes various wellness benefits",
      "Perfect for diffusers",
      "Beautiful gift packaging",
    ],
    ingredients: [
      "Lavender Blend",
      "Eucalyptus Blend",
      "Citrus Energy Blend",
      "Sleep Support Blend",
      "Focus Blend",
      "Stress Relief Blend",
    ],
    usage: "Add 3-5 drops to diffuser with water. Adjust amount based on room size and preference.",
    size: "6 x 10ml",
    inStock: true,
    featured: true,
  },
  {
    id: "9",
    name: "Charcoal Detox Face Mask",
    description: "Deep cleansing activated charcoal mask for purified, glowing skin",
    longDescription:
      "Purify and refresh your complexion with our Charcoal Detox Face Mask. Formulated with activated charcoal and kaolin clay, this powerful mask draws out impurities, minimizes pores, and leaves skin feeling clean and radiant.",
    price: 36.0,
    category: "Skincare",
    image: "/placeholder.svg?height=400&width=400",
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    benefits: [
      "Deeply cleanses and detoxifies",
      "Minimizes appearance of pores",
      "Removes excess oil",
      "Brightens complexion",
      "Suitable for oily and combination skin",
    ],
    ingredients: ["Activated Charcoal", "Kaolin Clay", "Tea Tree Oil", "Bentonite Clay", "Aloe Vera"],
    usage: "Apply thin layer to clean face. Leave for 10-15 minutes. Rinse with warm water.",
    size: "75ml",
    inStock: true,
  },
  {
    id: "10",
    name: "Luxury Spa Gift Set",
    description: "Premium spa collection with bath salts, body oil, and candle",
    longDescription:
      "The ultimate spa experience at home. Our Luxury Spa Gift Set includes a carefully curated selection of our best-selling products, beautifully packaged for gifting or self-care indulgence.",
    price: 95.0,
    category: "Gift Sets",
    image: "/placeholder.svg?height=400&width=400",
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    benefits: [
      "Complete spa experience",
      "Premium product selection",
      "Beautiful gift packaging",
      "Perfect for any occasion",
      "Includes 5 full-size products",
    ],
    ingredients: [
      "Himalayan Bath Salts",
      "Lavender Body Oil",
      "Aromatherapy Candle",
      "Face Serum Sample",
      "Silk Eye Mask",
    ],
    usage: "Each product includes individual usage instructions.",
    inStock: true,
    featured: true,
  },
  {
    id: "11",
    name: "Revitalizing Hair Oil Treatment",
    description: "Nourishing oil blend for stronger, shinier, healthier hair",
    longDescription:
      "Transform your hair with our Revitalizing Hair Oil Treatment. This luxurious blend of argan, coconut, and jojoba oils deeply nourishes hair from root to tip, reducing breakage and adding brilliant shine.",
    price: 44.0,
    category: "Hair Care",
    image: "/placeholder.svg?height=400&width=400",
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    benefits: [
      "Strengthens and repairs damaged hair",
      "Adds natural shine and softness",
      "Reduces frizz and flyaways",
      "Protects from heat damage",
      "Suitable for all hair types",
    ],
    ingredients: ["Argan Oil", "Coconut Oil", "Jojoba Oil", "Vitamin E", "Rosemary Extract"],
    usage: "Apply to damp or dry hair, focusing on ends. Can be used as overnight treatment.",
    size: "50ml",
    inStock: true,
  },
  {
    id: "12",
    name: "Calming Chamomile Night Cream",
    description: "Rich night cream with chamomile and peptides for overnight rejuvenation",
    longDescription:
      "Wake up to refreshed, radiant skin with our Calming Chamomile Night Cream. This rich formula works while you sleep to deeply hydrate, repair, and soothe your skin with the power of chamomile and advanced peptides.",
    price: 52.0,
    category: "Skincare",
    image: "/placeholder.svg?height=400&width=400",
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    benefits: [
      "Deeply hydrates overnight",
      "Reduces redness and inflammation",
      "Firms and plumps skin",
      "Contains anti-aging peptides",
      "Calming chamomile scent",
    ],
    ingredients: ["Chamomile Extract", "Peptide Complex", "Shea Butter", "Hyaluronic Acid", "Squalane"],
    usage: "Apply to clean face and neck before bed. Massage gently until absorbed.",
    size: "50ml",
    inStock: true,
  },
]
