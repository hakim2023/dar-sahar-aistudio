// Standalone Dar Sahar catalog data (Casablanca & Mohammedia, Morocco, MAD Dirham).
export const shop = {
  name: 'دار سحر',
  tagline: 'عبايات، كيمونو وحجابات فاخرة',
  whatsapp: '33695913743',
  email: 'contact@webandfix.com',
  city: 'الدار البيضاء · المحمدية',
  hours: 'الطلبات عبر واتساب طيلة الأسبوع، الرد في أقل من ساعة من 10:00 إلى 20:00.',
  delivery: 'توصيل سريع داخل الدار البيضاء والمحمدية فقط خلال 24 ساعة، مع إمكانية الاستلام المباشر واستبدال سهل خلال 7 أيام.',
  payNote: 'بدون دفع إلكتروني: نؤكد التوفر والمبلغ الإجمالي عبر واتساب، والدفع عند الاستلام في الدار البيضاء والمحمدية.',
  announce: 'التوصيل مجاني ابتداءً من 350 د.م. · الدار البيضاء والمحمدية · الدفع عند الاستلام',
  freeShipCents: 35000,
};

export const categories = [
  { id: 1, name: 'عبايات' },
  { id: 2, name: 'كيمونو' },
  { id: 3, name: 'أطقم' },
  { id: 4, name: 'حجاب وخمار' },
];

const angles = (slug) => [
  `./photos/${slug}/front.jpg`,
  `./photos/${slug}/side.jpg`,
  `./photos/${slug}/back.jpg`,
];

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const products = [
  { id: 1, cat_id: 1, slug: 'abaya-classique-noire', name: 'عباية كلاسيكية سوداء', price: 19900, old_price: 25000, sizes: SIZES, colors: ['أسود'], badge: 'الأكثر طلباً', descr: 'القطعة الأساسية لكل يوم: قصة مستقيمة وانسيابية بقماش ندى كوري خفيف لا يتجعد.', photos: angles('abaya-classique-noire') },
  { id: 2, cat_id: 1, slug: 'abaya-brodee-emeraude', name: 'عباية مطرزة زمردية', price: 28000, old_price: 35000, sizes: SIZES, colors: ['زمردي', 'أسود'], badge: '', descr: 'تطريز ذهبي راقٍ على الأكمام والحاشية، مثالية للأعياد والمناسبات.', photos: angles('abaya-brodee-emeraude') },
  { id: 3, cat_id: 1, slug: 'abaya-papillon-rose-poudre', name: 'عباية فراشة وردي بودرة', price: 22000, old_price: 0, sizes: SIZES, colors: ['وردي بودرة', 'ليلكي', 'بيج'], badge: 'جديد', descr: 'قصة فراشة واسعة وانسيابية بأكمام مدمجة تمنح راحة وأناقة لكل القامات.', photos: angles('abaya-papillon-rose-poudre') },
  { id: 4, cat_id: 1, slug: 'abaya-satin-bordeaux', name: 'عباية ساتان بوردو', price: 25000, old_price: 30000, sizes: SIZES, colors: ['بوردو', 'أسود'], badge: '', descr: 'ساتان مطفي فاخر مع حزام مطابق لإطلالة مسائية أنيقة.', photos: angles('abaya-satin-bordeaux') },
  { id: 5, cat_id: 1, slug: 'abaya-lin-sable', name: 'عباية كتان رملي', price: 23000, old_price: 0, sizes: SIZES, colors: ['رملي', 'أبيض كريمي'], badge: 'جديد', descr: 'مزيج الكتان والفيسكوز المسامي والناعم: عباية الصيف المثالية.', photos: angles('abaya-lin-sable') },
  { id: 6, cat_id: 2, slug: 'kimono-ouvert-kaki', name: 'كيمونو مفتوح كاكي', price: 18000, old_price: 0, sizes: SIZES, colors: ['كاكي', 'طوب'], badge: '', descr: 'كيمونو طويل مفتوح يُرتدى فوق فستان أو طقم، مزود بجيوب جانبية عملية.', photos: angles('kimono-ouvert-kaki') },
  { id: 7, cat_id: 2, slug: 'kimono-crepe-taupe', name: 'كيمونو كريب طوب', price: 19900, old_price: 25000, sizes: SIZES, colors: ['طوب', 'أسود'], badge: '', descr: 'قماش كريب انسيابي مع حزام قابل للإزالة، يُرتدى مفتوحاً أو مغلقاً.', photos: angles('kimono-crepe-taupe') },
  { id: 8, cat_id: 2, slug: 'kimono-brode-ivoire', name: 'كيمونو مطرز عاجي', price: 26000, old_price: 0, sizes: SIZES, colors: ['عاجي'], badge: 'إصدار محدود', descr: 'تطريز بلمسة ذهبية على الأكمام للمناسبات السعيدة.', photos: angles('kimono-brode-ivoire') },
  { id: 9, cat_id: 3, slug: 'ensemble-jilbab-2-pieces-gris-perle', name: 'طقم جلباب قطعتين رمادي لؤلؤي', price: 24000, old_price: 0, sizes: SIZES, colors: ['رمادي لؤلؤي', 'أسود', 'كاكي'], badge: '', descr: 'كاب طويل وتنورة مطابقة، ساتر ومريح بقماش خفيف وغير شفاف.', photos: angles('ensemble-jilbab-2-pieces-gris-perle') },
  { id: 10, cat_id: 3, slug: 'ensemble-khimar-et-jupe-prune', name: 'طقم خمار وتنورة برقوقي', price: 26000, old_price: 32000, sizes: SIZES, colors: ['برقوقي', 'كحلي'], badge: '', descr: 'خمار طويل وتنورة واسعة، مثالي للصلاة والخروج اليومي.', photos: angles('ensemble-khimar-et-jupe-prune') },
  { id: 11, cat_id: 4, slug: 'hijab-jersey-premium', name: 'حجاب جيرسي فاخر', price: 5900, old_price: 0, sizes: SIZES, colors: ['كراميل', 'أسود', 'أبيض', 'نيود', 'رمادي'], badge: 'الأكثر طلباً', descr: 'جيرسي سميك ومرن يثبت بسهولة بدون دبابيس. المقاس 180 × 70 سم.', photos: angles('hijab-jersey-premium') },
  { id: 12, cat_id: 4, slug: 'khimar-long-mousseline', name: 'خمار طويل شيفون', price: 12000, old_price: 0, sizes: SIZES, colors: ['كحلي', 'أسود', 'بيج'], badge: '', descr: 'خمار عملي بطبقتين ناعمتين يغطي حتى الخصر بانسيابية.', photos: angles('khimar-long-mousseline') },
  { id: 13, cat_id: 4, slug: 'hijab-soie-de-medine', name: 'حجاب حرير المدينة', price: 4900, old_price: 7500, sizes: SIZES, colors: ['وردي نيود', 'رملي', 'أسود'], badge: 'تخفيض', descr: 'حرير المدينة الخفيف والساتر، سهل اللف والتنسيق. المقاس 180 × 75 سم.', photos: angles('hijab-soie-de-medine') },
];

export const SWATCH_MAP = {
  'أسود': 'noir', 'زمردي': 'emeraude', 'وردي بودرة': 'rose-poudre', 'ليلكي': 'lilas',
  'بيج': 'beige', 'بوردو': 'bordeaux', 'رملي': 'sable', 'أبيض كريمي': 'blanc-casse',
  'أبيض': 'blanc', 'كاكي': 'kaki', 'طوب': 'taupe', 'عاجي': 'ivoire',
  'رمادي لؤلؤي': 'gris-perle', 'رمادي': 'gris', 'برقوقي': 'prune', 'كحلي': 'marine',
  'كراميل': 'caramel', 'نيود': 'nude', 'وردي نيود': 'rose-nude',
};
export const swatchKey = (c) => SWATCH_MAP[c] || 'default';
export const money = (c) => `${c % 100 ? (c / 100).toFixed(2) : String(c / 100)}\u00a0د.م.`;
export const discountPct = (p) => (p.old_price > p.price ? Math.round((1 - p.price / p.old_price) * 100) : 0);
