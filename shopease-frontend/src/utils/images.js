/** Fallback images when backend URLs are missing or fail to load */

export const CATEGORY_FALLBACK_IMAGES = {
  electronics: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=300&fit=crop',
  fashion: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=300&fit=crop',
  'home & kitchen': 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=300&h=300&fit=crop',
  home: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=300&h=300&fit=crop',
  books: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=300&fit=crop',
  sports: 'https://images.unsplash.com/photo-1461896836934-ff606ba7601c?w=300&h=300&fit=crop',
};

export const getCategoryImage = (category) => {
  const url = category?.imageUrl;
  if (url && url.startsWith('http')) {
    return url;
  }
  const key = category?.name?.toLowerCase();
  return CATEGORY_FALLBACK_IMAGES[key] || CATEGORY_FALLBACK_IMAGES.electronics;
};

export const HERO_SLIDES = [
  {
    id: 1,
    title: 'Big Billion Days',
    subtitle: 'Up to 70% off on Electronics & Fashion',
    cta: 'Shop Now',
    link: '/products',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=400&fit=crop',
    bg: 'from-blue-600 to-blue-800',
  },
  {
    id: 2,
    title: 'Free Delivery',
    subtitle: 'On orders above ₹999 — No minimum on first order',
    cta: 'Explore Deals',
    link: '/products?sortBy=price&sortDir=asc',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&h=400&fit=crop',
    bg: 'from-indigo-600 to-purple-700',
  },
  {
    id: 3,
    title: 'New Arrivals',
    subtitle: 'Latest smartphones, laptops & accessories',
    cta: 'View Collection',
    link: '/products',
    image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=1200&h=400&fit=crop',
    bg: 'from-emerald-600 to-teal-700',
  },
];

export const PROMO_BANNERS = [
  {
    title: 'Up to 50% Off',
    subtitle: 'Fashion & Lifestyle',
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba68737d?w=600&h=300&fit=crop',
    link: '/products?categoryId=2',
    accent: 'bg-pink-500',
  },
  {
    title: 'Electronics Sale',
    subtitle: 'Best prices on gadgets',
    image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=600&h=300&fit=crop',
    link: '/products?categoryId=1',
    accent: 'bg-blue-500',
  },
  {
    title: 'Home Essentials',
    subtitle: 'Kitchen & decor deals',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=300&fit=crop',
    link: '/products?categoryId=3',
    accent: 'bg-amber-500',
  },
];
