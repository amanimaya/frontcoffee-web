export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Menu', path: '/menu' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
  { label: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
  { label: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
];

export const CONTACT_INFO = {
  address: '42 Artisan Lane, Portland, OR 97201',
  phone: '(503) 555-0142',
  email: 'hello@brewandbloom.com',
  hours: [
    { days: 'Monday – Friday', time: '7:00 AM – 8:00 PM' },
    { days: 'Saturday', time: '8:00 AM – 9:00 PM' },
    { days: 'Sunday', time: '8:00 AM – 6:00 PM' },
  ],
};

export const GALLERY_CATEGORY_OPTIONS = [
  { value: 'coffee', label: 'Coffee' },
  { value: 'brunch', label: 'Brunch' },
  { value: 'dessert', label: 'Dessert' },
  { value: 'interior', label: 'Interior' },
  { value: 'events', label: 'Events' },
];

/** Filter list for gallery page — matches backend enum + "All" */
export const GALLERY_CATEGORIES = [
  'All',
  ...GALLERY_CATEGORY_OPTIONS.map((o) => o.value),
];

export const MENU_CATEGORY_OPTIONS = [
  { value: 'coffee', label: 'Coffee' },
  { value: 'brunch', label: 'Brunch' },
  { value: 'dessert', label: 'Dessert' },
  { value: 'cold-drink', label: 'Cold Drink' },
  { value: 'hot-drink', label: 'Hot Drink' },
  { value: 'breakfast', label: 'Breakfast' },
  { value: 'sandwich', label: 'Sandwich' },
];

/** Filter list for menu page — matches backend enum + "All" */
export const MENU_CATEGORIES = [
  'All',
  ...MENU_CATEGORY_OPTIONS.map((o) => o.value),
];

export const MENU_ITEMS = [
  {
    id: 1,
    name: 'House Blend Pour Over',
    description: 'Single-origin Ethiopian beans with notes of blueberry and dark chocolate.',
    price: 5.50,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
    featured: true,
  },
  {
    id: 2,
    name: 'Caramel Macchiato',
    description: 'Velvety espresso layered with steamed milk and house-made caramel.',
    price: 6.25,
    category: 'Espresso',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80',
    featured: true,
  },
  {
    id: 3,
    name: 'Matcha Latte',
    description: 'Ceremonial grade matcha whisked with oat milk and a touch of honey.',
    price: 5.75,
    category: 'Tea',
    image: 'https://images.unsplash.com/photo-1515823064-d6e0a046dd40?w=600&q=80',
    featured: true,
  },
  {
    id: 4,
    name: 'Almond Croissant',
    description: 'Buttery, flaky layers filled with almond cream and topped with sliced almonds.',
    price: 4.50,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80',
    featured: true,
  },
  {
    id: 5,
    name: 'Avocado Toast',
    description: 'Sourdough topped with smashed avocado, cherry tomatoes, and microgreens.',
    price: 9.00,
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=600&q=80',
    featured: true,
  },
  {
    id: 6,
    name: 'Turkey & Brie Sandwich',
    description: 'Roasted turkey, brie, arugula, and fig jam on ciabatta.',
    price: 11.50,
    category: 'Sandwiches',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80',
    featured: true,
  },
  {
    id: 7,
    name: 'Cold Brew',
    description: 'Slow-steeped for 18 hours, smooth and naturally sweet.',
    price: 4.75,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1517487881594-278f130ff9c9?w=600&q=80',
    featured: false,
  },
  {
    id: 8,
    name: 'Flat White',
    description: 'Double ristretto with microfoam milk for a silky texture.',
    price: 5.00,
    category: 'Espresso',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80',
    featured: false,
  },
  {
    id: 9,
    name: 'Chai Latte',
    description: 'House-blended spices simmered with organic black tea and steamed milk.',
    price: 5.25,
    category: 'Tea',
    image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600&q=80',
    featured: false,
  },
  {
    id: 10,
    name: 'Tiramisu',
    description: 'Classic Italian dessert with espresso-soaked ladyfingers and mascarpone.',
    price: 7.00,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1571877227209-a0d98ea607e9?w=600&q=80',
    featured: false,
  },
  {
    id: 11,
    name: 'Granola Bowl',
    description: 'House-made granola with Greek yogurt, fresh berries, and local honey.',
    price: 8.50,
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=600&q=80',
    featured: false,
  },
  {
    id: 12,
    name: 'Caprese Panini',
    description: 'Fresh mozzarella, heirloom tomatoes, basil pesto on grilled focaccia.',
    price: 10.50,
    category: 'Sandwiches',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80',
    featured: false,
  },
];

export const GALLERY_IMAGES = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80',
    alt: 'Cozy interior of the coffee shop with warm lighting',
    caption: 'Our welcoming space',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80',
    alt: 'Barista carefully pouring latte art',
    caption: 'Crafted with care',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80',
    alt: 'Fresh pastries displayed in a glass case',
    caption: 'Fresh daily pastries',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&q=80',
    alt: 'Coffee beans being roasted',
    caption: 'Small-batch roasting',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=800&q=80',
    alt: 'Customers enjoying coffee at outdoor seating',
    caption: 'Outdoor patio',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80',
    alt: 'Close-up of a beautifully crafted cappuccino',
    caption: 'Art in every cup',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&q=80',
    alt: 'Minimalist coffee bar with espresso machine',
    caption: 'Our espresso bar',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80',
    alt: 'Overhead view of coffee cups on a wooden table',
    caption: 'Gather & connect',
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80',
    alt: 'Morning sunlight streaming through café windows',
    caption: 'Morning light',
  },
];

export const FAQ_ITEMS = [
  {
    id: 1,
    question: 'Do you offer dairy-free milk alternatives?',
    answer: 'Yes! We offer oat, almond, soy, and coconut milk at no extra charge. All our milk alternatives are barista-grade for the best texture in your drinks.',
  },
  {
    id: 2,
    question: 'Can I reserve a table for groups?',
    answer: 'We accept reservations for groups of 6 or more. Please call us at least 24 hours in advance or use our contact form to request a reservation.',
  },
  {
    id: 3,
    question: 'Do you sell your coffee beans?',
    answer: 'Absolutely! We sell our house blend and seasonal single-origin beans by the bag. Ask your barista about our current selection or visit our menu page.',
  },
  {
    id: 4,
    question: 'Is there parking available?',
    answer: 'Street parking is available on Artisan Lane and surrounding streets. We also have a small lot behind the café with 8 spaces, first come first served.',
  },
  {
    id: 5,
    question: 'Do you host private events?',
    answer: 'Yes, we host private events after hours. Our space accommodates up to 40 guests. Contact us for availability and custom catering options.',
  },
];
