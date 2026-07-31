import { Category, MenuItem, CateringPackage, Review } from '../types';

export const CATEGORIES: Category[] = [
  { id: 'all', nameEn: 'All Items', nameAr: 'الكل', icon: 'Store' },
  { id: 'bread', nameEn: 'Fresh Breads', nameAr: 'خبز الساوردو', icon: 'Wheat' },
  { id: 'pastries', nameEn: 'French Pastries', nameAr: 'كرواسون ومعجنات', icon: 'Cookie' },
  { id: 'sweets', nameEn: 'Middle Eastern Sweets', nameAr: 'حلويات شرقية', icon: 'Sparkles' },
  { id: 'cakes', nameEn: 'Celebration Cakes', nameAr: 'كيك المناسبات', icon: 'Cake' },
  { id: 'savory', nameEn: 'Savory & Zaatar', nameAr: 'مخبوزات مالحة', icon: 'Sandwich' },
  { id: 'drinks', nameEn: 'Coffee & Karak', nameAr: 'مشروبات وقهوة', icon: 'Coffee' },
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    userName: 'سارة العتيبي - Sara Al-Otaibi',
    rating: 5,
    comment: 'خبز الساوردو عندهم خرافي! القشرة مقرمشة والداخل طري وهش جداً. أصبح طقساً أسبوعياً لعائلتنا.',
    date: '2026-07-28',
    itemTitle: 'Golden Heritage Sourdough Loaf',
    tags: ['Freshly Baked', 'Perfect Crust', 'Rich Aroma']
  },
  {
    id: 'rev-2',
    userName: 'Fahad M. - فهد',
    rating: 5,
    comment: 'طلبنا بوفيه الفطور للشركة لـ 40 شخص. الترتيب والالتزام بالوقت وطراوة معجنات الكرواسون والزعتر بيضت وجهنا مع ضيوفنا!',
    date: '2026-07-25',
    itemTitle: 'Corporate Morning Bakery Box',
    tags: ['Freshly Baked', 'Balanced Sweetness']
  },
  {
    id: 'rev-3',
    userName: 'Mona K. - منى',
    rating: 5,
    comment: 'تشيز كيك الكنافة بالفستق عبارة عن قطعة فنية. الحلاوة موزونة والتقديم ينفع أرقى المناسبات.',
    date: '2026-07-20',
    itemTitle: 'Pistachio Kunafa Cheesecake',
    tags: ['Balanced Sweetness', 'Rich Aroma']
  },
  {
    id: 'rev-4',
    userName: 'Tariq N. - طارق',
    rating: 4,
    comment: 'كرواسون اللوز طازج ولذيذ جداً مع شاي الكرك بالهيل. التوصيل كان سريع وسلس.',
    date: '2026-07-15',
    itemTitle: 'Artisan Almond Croissant',
    tags: ['Freshly Baked', 'Rich Aroma']
  }
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'kanz-001',
    nameEn: 'Golden Heritage Country Sourdough',
    nameAr: 'خبز الساوردو العضوي الذهبي',
    descEn: '36-hour naturally fermented rustic country loaf made with stone-ground organic wheat and a crunchy golden caramel crust.',
    descAr: 'رغيف الساوردو الريفي المخمر طبيعياً 36 ساعة بدقيق عضوي مطحون بالحجر مع قشرة مقرمشة ومذاق حمضي متوازن.',
    price: 28,
    category: 'bread',
    image: 'https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    ratingCount: 342,
    calories: 220,
    prepTimeMinutes: 10,
    isPopular: true,
    dietaryTags: ['organic', 'vegan', 'halal'],
    ingredientsEn: ['Organic Flour', 'Filtered Water', 'Sea Salt', 'Natural Sourdough Starter'],
    ingredientsAr: ['دقيق عضوي', 'ماء مفلتر', 'ملح بحري', 'خميرة ساوردو طبيعية'],
    reviews: [
      {
        id: 'r-101',
        userName: 'Ahmad S.',
        rating: 5,
        comment: 'Best sourdough in Riyadh by far! Perfectly aerated crumbs.',
        date: '2026-07-12'
      }
    ]
  },
  {
    id: 'kanz-002',
    nameEn: 'Cardamom & Rose Pistachio Croissant',
    nameAr: 'كرواسون الفستق بعبق الهيل وورد المدينة',
    descEn: 'Flaky French butter croissant layered with roasted pistachio frangipane, subtle green cardamom, and a dusting of organic rose petals.',
    descAr: 'كرواسون فرنسي هش بالزبدة النقية محشو بكريمة الفستق المحمص الممزوج بالهيل وماء الورد ورشة من بتلات الورد.',
    price: 24,
    category: 'pastries',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    rating: 4.95,
    ratingCount: 489,
    calories: 380,
    prepTimeMinutes: 5,
    isPopular: true,
    isNew: true,
    dietaryTags: ['organic', 'halal'],
    ingredientsEn: ['Pure French Butter', 'Organic Wheat Flour', 'Pistachios', 'Cardamom', 'Rose Water'],
    ingredientsAr: ['زبدة فرنسية فاخرة', 'دقيق عضوي', 'فستق حلبي', 'هيل ناعم', 'ماء ورد'],
    reviews: []
  },
  {
    id: 'kanz-003',
    nameEn: 'Pistachio Kunafa Cheesecake Tart',
    nameAr: 'تارت تشيز كيك الكنافة بالفستق الحلبى',
    descEn: 'Crispy golden kunafa crust filled with velvety cream cheese, drizzled with orange blossom syrup and topped with crushed pistachios.',
    descAr: 'قاعدة كنافة ذهبية مقرمشة محشوة بالكريمة الغنية ومسقية بشيرة زهر البرتقال مع طبقة سخية من الفستق الحلبي.',
    price: 36,
    category: 'sweets',
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=80',
    rating: 4.88,
    ratingCount: 215,
    calories: 450,
    prepTimeMinutes: 15,
    isPopular: true,
    dietaryTags: ['halal'],
    ingredientsEn: ['Kunafa Dough', 'Cream Cheese', 'Pistachio Paste', 'Orange Blossom Water', 'Ghee'],
    ingredientsAr: ['عجينة كنافة', 'جبنة كريمية', 'معجون فستق', 'ماء زهر', 'سمن بلدي'],
    reviews: []
  },
  {
    id: 'kanz-004',
    nameEn: 'Wild Olive & Zaatar Sourdough Focaccia',
    nameAr: 'فوكاشيا الزعتر البلدي والزيتون الأسود',
    descEn: 'Pillowy Italian focaccia infused with cold-pressed Palestinian olive oil, wild zaatar herbs, cherry tomatoes, and Kalamata olives.',
    descAr: 'خبز الفوكاشيا الهش والمدعم بزيت الزيتون البكر والزعتر الجبلي البري مع الطماطم الكرزية والزيتون.',
    price: 32,
    category: 'savory',
    image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=800&q=80',
    rating: 4.85,
    ratingCount: 168,
    calories: 290,
    prepTimeMinutes: 10,
    dietaryTags: ['organic', 'vegan', 'halal'],
    ingredientsEn: ['Flour', 'Extra Virgin Olive Oil', 'Wild Zaatar', 'Cherry Tomatoes', 'Olives'],
    ingredientsAr: ['دقيق', 'زيت زيتون بكر ممتاز', 'زعتر بري', 'طماطم كرزية', 'زيتون'],
    reviews: []
  },
  {
    id: 'kanz-005',
    nameEn: 'Signature Kanz Saffron & Vanilla Layer Cake',
    nameAr: 'كيكة كنز بالزعفران الملكي والفانيليا',
    descEn: 'Moist sponge cake infused with saffron milk, layered with whipped vanilla bean cream and decorated with edible 24k gold leaf.',
    descAr: 'كيكة هشة غنية بجمال حليب الزعفران الملكي وطبقات الكريمة المخفوقة بالفانيليا ومزينة بلمسات من ورق الذهب الخالص.',
    price: 190,
    category: 'cakes',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    ratingCount: 142,
    calories: 410,
    prepTimeMinutes: 30,
    isPopular: true,
    dietaryTags: ['halal'],
    ingredientsEn: ['Royal Saffron', 'Madagascar Vanilla', 'Organic Flour', 'Fresh Cream', 'Edible Gold'],
    ingredientsAr: ['زعفران ملكي', 'فانيليا مدغشقر', 'دقيق عضوي', 'كريمة طازجة', 'ذهب قابل للأكل'],
    reviews: []
  },
  {
    id: 'kanz-006',
    nameEn: 'Parisian Pain au Chocolat',
    nameAr: 'بان أو شوكولا بالشوكولاتة الداكنة',
    descEn: 'Multi-layered butter pastry folded over two bars of rich 64% Valrhona French dark chocolate.',
    descAr: 'معجنة فرنسية متعددة الطبقات بالزبدة تحتوي على قضيبين من الشوكولاتة الداكنة الفاخرة.',
    price: 21,
    category: 'pastries',
    image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=800&q=80',
    rating: 4.82,
    ratingCount: 310,
    calories: 340,
    prepTimeMinutes: 5,
    dietaryTags: ['organic', 'halal'],
    ingredientsEn: ['French Butter', 'Valrhona Chocolate', 'Flour', 'Milk', 'Sugar'],
    ingredientsAr: ['زبدة فرنسية', 'شوكولاتة فالرونا', 'دقيق', 'حليب', 'سكر'],
    reviews: []
  },
  {
    id: 'kanz-007',
    nameEn: 'Traditional Cardamom & Date Babka Loaf',
    nameAr: 'بابكا التمر الفاخر بالهيل والدارسين',
    descEn: 'Braided brioche dough filled with Medjool date paste, crushed walnuts, cinnamon, and aromatic ground cardamom.',
    descAr: 'خبز البريوش الضفيرة المحشو بمعجون تمر المجدول والجوز المجروش والدارسين مع نكهة الهيل الحالمة.',
    price: 45,
    category: 'bread',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    rating: 4.91,
    ratingCount: 184,
    calories: 360,
    prepTimeMinutes: 10,
    dietaryTags: ['organic', 'halal'],
    ingredientsEn: ['Medjool Dates', 'Walnuts', 'Brioche Dough', 'Cardamom', 'Cinnamon'],
    ingredientsAr: ['تمر مجدول', 'جوز', 'عجينة بريوش', 'هيل', 'قرفة'],
    reviews: []
  },
  {
    id: 'kanz-008',
    nameEn: 'Royal Smoked Salmon & Cream Cheese Brioche',
    nameAr: 'ساندويتش السلمون المدخن وجبن الأعشاب',
    descEn: 'Toasted brioche bun filled with premium Atlantic smoked salmon, capers, fresh dill, and house garlic herb cream cheese.',
    descAr: 'خبز البريوش المحمص المحشو بالسلمون النرويجي المدخن والكبر والشبت الطازج مع جبنة الأعشاب والفيتا.',
    price: 38,
    category: 'savory',
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=800&q=80',
    rating: 4.79,
    ratingCount: 96,
    calories: 410,
    prepTimeMinutes: 10,
    dietaryTags: ['halal'],
    ingredientsEn: ['Atlantic Salmon', 'Brioche', 'Cream Cheese', 'Dill', 'Capers'],
    ingredientsAr: ['سلمون مدخن', 'خبز بريوش', 'جبن كريمي', 'شبت', 'كبر'],
    reviews: []
  },
  {
    id: 'kanz-009',
    nameEn: 'Brewed Karak Chai Pot (1 Liter)',
    nameAr: 'إبريق شاي كرك الهيل والزعفران (1 ليتر)',
    descEn: 'Slow-simmered black tea brewed with evaporated milk, crushed green cardamom pods, saffron threads, and whole cloves.',
    descAr: 'شاي كرك غني ومطبوخ على نار هادئة بحليب المبخر مع الهيل الأخضر وشعيرات الزعفران والقرنفل.',
    price: 42,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    rating: 4.96,
    ratingCount: 520,
    calories: 180,
    prepTimeMinutes: 10,
    isPopular: true,
    dietaryTags: ['halal', 'gluten-free'],
    ingredientsEn: ['Ceylon Black Tea', 'Evaporated Milk', 'Cardamom', 'Saffron', 'Cloves'],
    ingredientsAr: ['شاي أسراد', 'حليب مبخر', 'هيل', 'زعفران', 'قرنفل'],
    reviews: []
  }
];

export const CATERING_PACKAGES: CateringPackage[] = [
  {
    id: 'pkg-corporate',
    titleEn: 'Corporate Morning Bakery Box',
    titleAr: 'باقة الفطور والتوريد للمؤسسات',
    descEn: 'Ideal for executive breakfast meetings, team workshops, and morning client presentations.',
    descAr: 'باقة مثالية لاجتماعات الإدارة العليا وورش العمل واستقبال الضيوف صباحاً.',
    pricePerPerson: 45,
    minGuests: 15,
    itemsEn: [
      'Assorted Butter & Almond Croissants',
      'Zaatar & Olive Sourdough Mini Bites',
      'Fresh Fruit & Date Tarts',
      '1L Flasks of Karak Chai & Specialty Brew'
    ],
    itemsAr: [
      'تشكيلة كرواسون الزبدة واللوز',
      'ميني فوكاشيا ولفائف الزعتر بالزيتون',
      'تارت الفواكه والتمر الفاخر',
      'صناديق شاي الكرك والقهوة المختصة'
    ],
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'pkg-wedding',
    titleEn: 'Luxury Banquet & Wedding Dessert Spread',
    titleAr: 'بوفيه حلويات الأعراس والمناسبات الكبرى',
    descEn: 'An opulent display featuring custom wedding tier cakes, baklava, mini tarts, and saffron pastries with live setup.',
    descAr: 'عرض ضيافة فاخر يشمل كيكة المناسبات متعددة الطبقات والبقلاوة والتارت الراقية مع خدمة التنسيق في القاعة.',
    pricePerPerson: 85,
    minGuests: 30,
    itemsEn: [
      'Custom Multi-tier Saffron / Vanilla Celebration Cake',
      'Pistachio Kunafa Mini Tarts',
      'Cardamom & Rose Macarons',
      'Artisan Sourdough Cracker & Cheese Board'
    ],
    itemsAr: [
      'كيكة مناسبات فاخرة بالزعفران والفانيليا',
      'ميني تارت كنافة الفستق',
      'ماكرون الهيل وماء الورد',
      'صينية أجبان ومخبوزات الساوردو الهشة'
    ],
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'pkg-gathering',
    titleEn: 'Afternoon Tea & Royal Sweets Box',
    titleAr: 'صندوق ضيافة الجلسات والشاي العائلي',
    descEn: 'A balanced selection of sweet and savory miniature bites tailored for tea time and home gatherings.',
    descAr: 'تشكيلة متوازنة من المخبوزات الميني الحلوة والمالحة المصممة لجلسات الشاي والجمعات العائلية.',
    pricePerPerson: 55,
    minGuests: 10,
    itemsEn: [
      'Mini Babka Slices with Medjool Dates',
      'Smoked Salmon & Brioche Pinwheels',
      'Pistachio Basbousa Cubes',
      'Signature Karak Chai Flask'
    ],
    itemsAr: [
      'شرائح ميني بابكا التمر والجوز',
      'لفائف السلمون المدخن والبريوش',
      'مكعبات بسبوسة الفستق الذهبية',
      'إبريق شاي كرك المخبز الفاخر'
    ],
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=80',
    popular: true
  }
];
