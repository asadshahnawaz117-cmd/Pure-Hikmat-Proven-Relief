import React, { useState, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  ShieldCheck,
  Sprout,
  Truck,
  Headset,
  ArrowRight,
  CheckCircle2,
  X,
} from 'lucide-react';
import {
  HERO_SLIDES,
  HEALTH_CATEGORIES,
  CATALOG_PRODUCTS,
  BASKET_PRESETS,
  UPCOMING_PRODUCTS,
  ProductItem,
  BasketPreset,
  UpcomingProduct,
  HealthCategoryId,
} from './data/catalog';
import {
  GutCareIcon,
  JointReliefIcon,
  MensVitalityIcon,
  ImmunityShieldIcon,
  HerbalOilIcon,
  SunburstBadge,
} from './components/Icons';
import { Header } from './components/Header';
import {
  CartEntry,
  CartDrawer,
  CustomBasketModal,
  ProductDetailModal,
  RemedySessionModal,
  WhatsAppOrderModal,
  UpcomingModal,
  BlogModal,
} from './components/Modals';

export default function App() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [basketOffset, setBasketOffset] = useState(0);
  const [activeNavId, setActiveNavId] = useState('cooling-tacchch');
  const [selectedCategory, setSelectedCategory] = useState<HealthCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Cart & Modals State
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [remedyOpen, setRemedyOpen] = useState(false);
  const [blogOpen, setBlogOpen] = useState(false);
  const [activeBasketPreset, setActiveBasketPreset] = useState<BasketPreset | null>(null);
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [activeUpcoming, setActiveUpcoming] = useState<UpcomingProduct | null>(null);

  // Newsletter & Toast State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [infoModal, setInfoModal] = useState<{ title: string; body: string } | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const addProductToCart = (product: ProductItem, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: qty,
          meta: product.weight,
        },
      ];
    });
    showToast(`Added "${product.name}" to cart`);
  };

  const addCustomBasketToCart = (
    basketName: string,
    selectedItems: ProductItem[],
    price: number,
    image: string
  ) => {
    const uniqueId = `custom-${Date.now()}`;
    setCart((prev) => [
      ...prev,
      {
        id: uniqueId,
        name: basketName,
        price,
        image,
        quantity: 1,
        meta: selectedItems.map((i) => i.name.split(' (')[0]).join(' + '),
      },
    ]);
    showToast(`Added "${basketName}" (30% Saved) to cart`);
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectNav = (navId: string, category?: HealthCategoryId, action?: 'blog') => {
    if (action === 'blog') {
      setBlogOpen(true);
      return;
    }
    setActiveNavId(navId);
    if (category) {
      setSelectedCategory(category);
      scrollToSection('bestsellers-section');
    }
  };

  const handleSelectCategory = (catId: Exclude<HealthCategoryId, 'all'>) => {
    setSelectedCategory((prev) => (prev === catId ? 'all' : catId));
    scrollToSection('bestsellers-section');
  };

  const bundleProducts = useMemo(
    () => CATALOG_PRODUCTS.filter((p) => p.section === 'bundle'),
    []
  );
  const superDealProducts = useMemo(
    () => CATALOG_PRODUCTS.filter((p) => p.section === 'superdeal'),
    []
  );
  const bulkProducts = useMemo(
    () => CATALOG_PRODUCTS.filter((p) => p.section === 'bulk'),
    []
  );
  const refillProducts = useMemo(
    () => CATALOG_PRODUCTS.filter((p) => p.section === 'refill'),
    []
  );

  const displayedBestsellers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (selectedCategory === 'all' && !q) {
      return CATALOG_PRODUCTS.filter((p) => p.section === 'bestseller');
    }
    return CATALOG_PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === 'all' || p.category === selectedCategory;
      const queryMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.ingredients.some((i) => i.toLowerCase().includes(q));
      return catMatch && queryMatch;
    });
  }, [selectedCategory, searchQuery]);

  const visibleBaskets = useMemo(() => {
    const list: BasketPreset[] = [];
    for (let i = 0; i < 3; i++) {
      list.push(BASKET_PRESETS[(basketOffset + i) % BASKET_PRESETS.length]);
    }
    return list;
  }, [basketOffset]);

  const currentHero = HERO_SLIDES[heroIndex];

  const renderCategoryIcon = (id: Exclude<HealthCategoryId, 'all'>, img?: string) => {
    if (img) {
      return (
        <img
          src={img}
          alt={id}
          referrerPolicy="no-referrer"
          className="w-16 h-16 rounded-full object-cover"
        />
      );
    }
    switch (id) {
      case 'Pain & Gut Care':
        return <GutCareIcon className="w-11 h-11" />;
      case 'Joint & Pain Relief':
        return <JointReliefIcon className="w-11 h-11" />;
      case "Men's Vitality":
        return <MensVitalityIcon className="w-11 h-11" />;
      case 'Immunity & Defense':
        return <ImmunityShieldIcon className="w-11 h-11" />;
      case 'Herbal Oils':
        return <HerbalOilIcon className="w-11 h-11" />;
      default:
        return <GutCareIcon className="w-11 h-11" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#16241B]">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeNavId={activeNavId}
        onSelectNav={handleSelectNav}
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenWhatsApp={() => setWhatsappOpen(true)}
        onResetHome={() => {
          setSelectedCategory('all');
          setSearchQuery('');
          setActiveNavId('cooling-tacchch');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        products={CATALOG_PRODUCTS}
        onSelectProduct={(p) => setActiveProduct(p)}
      />

      <main className="flex-1">
        {/* 1. HERO BANNER CAROUSEL — matched to screenshot proportions & #014025 forest green */}
        <section
          aria-label="Featured herbal promotion"
          className="relative bg-[#014025] text-white overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-10 sm:px-14 lg:px-16 pt-6 pb-4 sm:pt-8 sm:pb-5 relative">
            {/* Left Carousel Arrow */}
            <button
              type="button"
              onClick={() =>
                setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
              }
              aria-label="Previous hero slide"
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Right Carousel Arrow */}
            <button
              type="button"
              onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label="Next hero slide"
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
              {/* Left Headline + Sunburst Badge + CTAs */}
              <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-5">
                  <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.12] tracking-tight text-balance max-w-[330px]">
                    {currentHero.headline}
                  </h1>
                  <SunburstBadge
                    top={currentHero.badgeTop}
                    value={currentHero.badgeValue}
                    bottom={currentHero.badgeBottom}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('todays-deals')}
                    className="px-5 py-2.5 rounded-lg bg-[#E5C143] hover:bg-[#D8B135] text-[#112A1B] font-bold text-sm shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {currentHero.primaryCta}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRemedyOpen(true)}
                    className="px-5 py-2.5 rounded-lg border border-[#E5C143]/80 bg-transparent hover:bg-white/10 text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {currentHero.secondaryCta}
                  </button>
                </div>
              </div>

              {/* Right Hero Product Arrangement — exact cropped photo seamlessly blended */}
              <div className="lg:col-span-6 flex items-center justify-center">
                <img
                  src={currentHero.image}
                  alt="Karar Matab classical herbal jars, arq bottles, and pure raw herbs"
                  referrerPolicy="no-referrer"
                  className="w-full max-w-[540px] h-auto object-contain mx-auto select-none [mask-image:radial-gradient(ellipse_at_center,black_78%,transparent_100%)]"
                />
              </div>
            </div>

            {/* Bottom Carousel Indicator Dots */}
            <div className="flex items-center justify-center gap-2 mt-3">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setHeroIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    heroIndex === idx ? 'w-6 bg-[#E5C143]' : 'w-2 bg-white/85 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 2. SHOP BY HEALTH CATEGORY */}
        <section className="bg-white py-8 sm:py-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl font-bold text-center text-[#16241B] mb-7">
              Shop by Health Category
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 sm:gap-6">
              {HEALTH_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat.id)}
                    className="group flex flex-col items-center gap-2.5 focus:outline-none cursor-pointer"
                  >
                    <div
                      className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-[#064E2B]/15 ring-2 ring-[#064E2B] scale-105'
                          : 'bg-[#DCEEE1] group-hover:bg-[#CDE5D4] group-hover:-translate-y-0.5'
                      }`}
                    >
                      {renderCategoryIcon(cat.id, cat.image)}
                    </div>
                    <span
                      className={`text-xs sm:text-[13px] font-semibold text-center leading-tight ${
                        isSelected ? 'text-[#064E2B] underline underline-offset-4' : 'text-[#16241B]'
                      }`}
                    >
                      {cat.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. TODAY'S DEALS (Bundle Deals + SuperDeals) */}
        <section id="todays-deals" className="bg-[#FAF4DF] py-8 sm:py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl font-bold text-center text-[#16241B] mb-5">
              Today&apos;s Deals
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
              {/* Left Card: Bundle Deals */}
              <div className="bg-white rounded-2xl border border-stone-200/80 shadow-xs p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h3 className="text-lg sm:text-xl font-bold text-[#16241B]">Bundle Deals</h3>
                  <span className="px-3.5 py-1 rounded-full bg-[#E5C143] text-[#16241B] text-xs font-bold whitespace-nowrap">
                    About 4 Items for 1,999/-
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {bundleProducts.map((bundle) => (
                    <div
                      key={bundle.id}
                      className="group flex flex-col items-center text-center"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveProduct(bundle)}
                        className="w-full h-24 sm:h-28 rounded-xl bg-[#F6F6F4] border border-stone-100 p-2 flex items-center justify-center overflow-hidden hover:border-[#064E2B]/40 transition-colors cursor-pointer"
                      >
                        <img
                          src={bundle.image}
                          alt={bundle.name}
                          referrerPolicy="no-referrer"
                          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                        />
                      </button>
                      <div className="flex items-center justify-center gap-0.5 mt-2 text-amber-400">
                        {[...Array(5)].map((_, idx) => (
                          <Star key={idx} className="w-3 h-3 fill-current" />
                        ))}
                        <span className="text-[11px] text-stone-500 ml-1 tabular-nums">
                          {bundle.rating}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => addProductToCart(bundle, 1)}
                        className="mt-1 text-sm sm:text-base font-extrabold text-[#16241B] hover:text-[#064E2B] tabular-nums cursor-pointer"
                        title="Click to add bundle to cart"
                      >
                        PC {bundle.price.toLocaleString()}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Card: SuperDeals */}
              <div className="bg-white rounded-2xl border border-stone-200/80 shadow-xs p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h3 className="text-lg sm:text-xl font-bold text-[#16241B]">SuperDeals</h3>
                  <span className="px-3.5 py-1 rounded-full bg-[#E02424] text-white text-xs font-bold whitespace-nowrap">
                    Up to 50% /-
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {superDealProducts.map((deal) => (
                    <div
                      key={deal.id}
                      className="group flex flex-col items-center text-center"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveProduct(deal)}
                        className="relative w-full h-24 sm:h-28 rounded-xl bg-[#F6F6F4] border border-stone-100 p-2 flex items-center justify-center overflow-hidden hover:border-[#064E2B]/40 transition-colors cursor-pointer"
                      >
                        {deal.discountBadge && (
                          <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-[#E02424] text-white text-[10px] font-bold leading-none">
                            {deal.discountBadge}
                          </span>
                        )}
                        <img
                          src={deal.image}
                          alt={deal.name}
                          referrerPolicy="no-referrer"
                          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => addProductToCart(deal, 1)}
                        className="mt-2.5 flex flex-wrap items-baseline justify-center gap-1.5 cursor-pointer"
                        title="Click to add SuperDeal to cart"
                      >
                        <span className="text-sm sm:text-base font-extrabold text-[#16241B] hover:text-[#064E2B] tabular-nums">
                          Rs. {deal.price.toLocaleString()}
                        </span>
                        {deal.originalPrice && (
                          <span className="text-xs text-stone-400 line-through tabular-nums">
                            Rs. {deal.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. BUILD YOUR CUSTOM HERBAL BASKET — PICK ANY 3 & SAVE 30% */}
        <section className="bg-[#C5DFCD] py-8 sm:py-10 relative">
          <div className="max-w-7xl mx-auto px-10 sm:px-14 relative">
            <h2 className="text-lg sm:text-2xl font-bold text-center text-[#16241B] mb-5 text-balance">
              Build Your Custom Herbal Basket — Pick Any 3 &amp; Save 30%
            </h2>

            {/* Carousel Controls */}
            <button
              type="button"
              onClick={() =>
                setBasketOffset((prev) => (prev - 1 + BASKET_PRESETS.length) % BASKET_PRESETS.length)
              }
              aria-label="Previous herbal baskets"
              className="absolute left-2 sm:left-4 top-[58%] -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setBasketOffset((prev) => (prev + 1) % BASKET_PRESETS.length)}
              aria-label="Next herbal baskets"
              className="absolute right-2 sm:right-4 top-[58%] -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {visibleBaskets.map((basket) => (
                <div
                  key={basket.id}
                  className="bg-[#FBF2D8] rounded-xl p-4 border border-[#E5D4A3] shadow-xs flex flex-col items-center text-center justify-between"
                >
                  <div className="w-full h-24 sm:h-28 flex items-center justify-center mb-2.5">
                    <img
                      src={basket.image}
                      alt={basket.title}
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="space-y-0.5 mb-2.5">
                    <h3 className="text-xs sm:text-sm font-bold text-[#16241B] leading-snug">
                      {basket.title}
                    </h3>
                    <p className="text-sm sm:text-base font-extrabold text-[#16241B] tabular-nums">
                      Rs. {basket.price.toLocaleString()}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveBasketPreset(basket)}
                    className="px-5 py-2 rounded-lg bg-[#064E2B] hover:bg-[#054424] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Customise Basket
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. TRUST STRIP + BULK SAVER HERBAL PACKS & BUY AGAIN / REFILL */}
        <section className="bg-[#064E2B] py-7 sm:py-9 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            {/* 4 Trust Pillars */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
              <div className="flex items-center justify-center gap-3">
                <ShieldCheck className="w-8 h-8 text-[#E5C143] shrink-0" strokeWidth={1.75} />
                <div className="leading-tight">
                  <p className="text-sm sm:text-base font-extrabold">100%</p>
                  <p className="text-xs text-emerald-100">Herbal Solutions</p>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Sprout className="w-8 h-8 text-[#E5C143] shrink-0" strokeWidth={1.75} />
                <div className="leading-tight">
                  <p className="text-sm sm:text-base font-extrabold tabular-nums">360+</p>
                  <p className="text-xs text-emerald-100">Herbal Formulations</p>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Truck className="w-8 h-8 text-[#E5C143] shrink-0" strokeWidth={1.75} />
                <div className="leading-tight">
                  <p className="text-sm sm:text-base font-extrabold">Cash</p>
                  <p className="text-xs text-emerald-100">on Delivery</p>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Headset className="w-8 h-8 text-[#E5C143] shrink-0" strokeWidth={1.75} />
                <div className="leading-tight">
                  <p className="text-sm sm:text-base font-extrabold tabular-nums">24/7</p>
                  <p className="text-xs text-emerald-100">Patient Support</p>
                </div>
              </div>
            </div>

            {/* Bulk Saver Herbal Packs + Buy Again / Refill With 50% Off */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 text-[#16241B]">
              {/* Left White Card: Bulk Saver Herbal Packs */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm">
                <h3 className="text-base sm:text-lg font-bold text-[#16241B] mb-3.5">
                  Bulk Saver Herbal Packs
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {bulkProducts.map((pack) => (
                    <button
                      key={pack.id}
                      type="button"
                      onClick={() => setActiveProduct(pack)}
                      className="group flex flex-col items-center text-center cursor-pointer"
                    >
                      <div className="w-full h-20 rounded-xl border border-stone-100 bg-[#F6F6F4] p-2 flex items-center justify-center group-hover:border-[#064E2B]/40 transition-colors">
                        <img
                          src={pack.image}
                          alt={pack.name}
                          referrerPolicy="no-referrer"
                          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <span className="mt-2 text-xs font-extrabold text-[#16241B] tabular-nums">
                        PACK {pack.price.toLocaleString()}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right White Card: Buy Again / Refill With 50% Off */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm">
                <h3 className="text-base sm:text-lg font-bold text-[#16241B] mb-3.5">
                  Buy Again / Refill With 50% Off
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {refillProducts.map((item, idx) => {
                    const topPill =
                      idx === 1
                        ? 'Kaplayi Powder'
                        : idx === 2
                        ? 'Chirayta Tablets'
                        : idx === 3
                        ? 'Neem Powder'
                        : null;
                    const bottomLabel =
                      idx === 0
                        ? 'Kaplayi Powder'
                        : idx === 1
                        ? 'Chirayta Tablets'
                        : idx === 2
                        ? 'PACK 1,999'
                        : 'Triphala Churna';
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveProduct(item)}
                        className="group flex flex-col items-center text-center justify-end cursor-pointer"
                      >
                        <div className="w-full h-20 rounded-xl border border-stone-100 bg-[#F6F6F4] p-1.5 flex flex-col items-center justify-center group-hover:border-[#064E2B]/40 transition-colors">
                          {topPill && (
                            <span className="px-2 py-0.5 mb-1 rounded-full bg-[#EFE1B4] text-[#16241B] text-[9px] font-bold truncate max-w-full leading-tight">
                              {topPill}
                            </span>
                          )}
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className={`${topPill ? 'max-h-12' : 'max-h-16'} max-w-full object-contain group-hover:scale-105 transition-transform`}
                          />
                        </div>
                        <span className="mt-2 text-[11px] font-bold text-[#16241B] leading-tight line-clamp-1">
                          {bottomLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. BESTSELLING HERBAL PRODUCTS & FLASH OFFERS */}
        <section id="bestsellers-section" className="bg-white py-9 sm:py-11">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center mb-6 gap-2">
              <h2 className="text-xl sm:text-2xl font-bold text-center text-[#16241B]">
                Bestselling Herbal Products &amp; Flash Offers
              </h2>
              {(selectedCategory !== 'all' || searchQuery.trim() !== '') && (
                <div className="flex items-center gap-2 text-xs text-stone-600">
                  <span>
                    Showing{' '}
                    <strong className="text-[#064E2B]">
                      {selectedCategory !== 'all' ? selectedCategory : 'Search Results'}
                    </strong>
                    {searchQuery.trim() ? ` matching "${searchQuery}"` : ''} ({displayedBestsellers.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('all');
                      setSearchQuery('');
                    }}
                    className="px-2.5 py-0.5 rounded bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold cursor-pointer"
                  >
                    Show All
                  </button>
                </div>
              )}
            </div>

            {displayedBestsellers.length === 0 ? (
              <div className="py-12 text-center bg-stone-50 rounded-2xl border border-stone-200">
                <p className="text-sm font-semibold text-stone-700">
                  No herbal formulations matched your filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-3 px-4 py-2 rounded-lg bg-[#064E2B] text-white text-xs font-semibold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
                {displayedBestsellers.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-xl border border-stone-200/90 p-3 flex flex-col justify-between hover:shadow-md hover:-translate-y-0.5 transition-all"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="relative w-full h-28 flex items-center justify-center rounded-lg bg-white mb-2 cursor-pointer"
                      >
                        {product.discountBadge && (
                          <span className="absolute top-0 left-0 px-2 py-0.5 rounded bg-[#E02424] text-white text-[10px] font-bold uppercase tracking-tight">
                            {product.discountBadge}
                          </span>
                        )}
                        <img
                          src={product.image}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="max-h-24 max-w-full object-contain"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="text-left w-full cursor-pointer"
                      >
                        <h3 className="text-xs sm:text-[13px] font-bold text-[#16241B] leading-snug line-clamp-2 min-h-[2.3em] hover:text-[#064E2B]">
                          {product.name}
                        </h3>
                      </button>

                      <div className="flex items-center gap-0.5 text-amber-400 my-1.5">
                        {[...Array(5)].map((_, idx) => (
                          <Star key={idx} className="w-3 h-3 fill-current" />
                        ))}
                      </div>

                      <div className="flex flex-wrap items-baseline gap-1.5 mb-2.5">
                        <span className="text-sm font-extrabold text-[#16241B] tabular-nums">
                          Rs. {product.price.toLocaleString()}
                        </span>
                        {product.originalPrice && (
                          <span className="text-[11px] text-stone-400 line-through tabular-nums">
                            Rs. {product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => addProductToCart(product, 1)}
                      className="w-full py-2 rounded-lg bg-[#064E2B] hover:bg-[#054424] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Add to Cart
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 7. UPCOMING HERBAL FORMULATIONS (COMING SOON) */}
        <section className="bg-[#EFE1B4] py-9 sm:py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-[#16241B]">
                Upcoming Herbal Formulations
              </h2>
              <p className="text-sm font-medium text-[#3A3525] mt-0.5">(Coming Soon)</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {UPCOMING_PRODUCTS.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#E5CE8B] rounded-xl p-3.5 border border-[#D8BF76] flex items-center gap-4 shadow-xs"
                >
                  <div className="w-24 h-24 rounded-lg bg-white p-2 flex items-center justify-center shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-2.5">
                    <h3 className="text-sm font-bold text-[#16241B] leading-snug">
                      {item.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setActiveUpcoming(item)}
                      className="w-full sm:w-auto px-6 py-2 rounded-lg bg-[#064E2B] hover:bg-[#054424] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Know More
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 8. FOOTER — exact columns and extracted Karar Matab logo */}
      <footer className="bg-[#064E2B] text-white py-9">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
            {/* Brand Column */}
            <div className="lg:col-span-3 flex items-center gap-2.5">
              <img
                src="/assets/extracted/logo_mark_transparent.png"
                alt="Karar Matab Logo"
                referrerPolicy="no-referrer"
                className="w-11 h-11 object-contain shrink-0"
              />
              <span className="text-lg font-bold leading-none text-white whitespace-nowrap">
                karar,matab,web
              </span>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 space-y-2">
              <h3 className="text-sm font-bold text-white">Quick Links</h3>
              <ul className="space-y-1.5 text-xs text-emerald-100/90">
                <li>
                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="hover:text-[#E5C143] transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      setInfoModal({
                        title: 'About Karar Matab',
                        body: 'Karar Matab is a traditional Unani dispensary offering 360+ classical herbal formulations prepared from clean, raw botanicals, wildflower honey, and traditional copper-still distillates.',
                      })
                    }
                    className="hover:text-[#E5C143] transition-colors cursor-pointer"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setWhatsappOpen(true)}
                    className="hover:text-[#E5C143] transition-colors cursor-pointer"
                  >
                    Contact Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      setInfoModal({
                        title: 'Our Policies',
                        body: '100% authentic herbal sourcing, sealed hygienic packaging, transparent Cash on Delivery terms, and strict patient confidentiality during Hakeem consultations.',
                      })
                    }
                    className="hover:text-[#E5C143] transition-colors cursor-pointer"
                  >
                    Our Policies
                  </button>
                </li>
              </ul>
            </div>

            {/* Health Categories */}
            <div className="lg:col-span-2 space-y-2">
              <h3 className="text-sm font-bold text-white">Health Categories</h3>
              <ul className="space-y-1.5 text-xs text-emerald-100/90">
                {HEALTH_CATEGORIES.slice(0, 4).map((cat) => (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectCategory(cat.id)}
                      className="hover:text-[#E5C143] transition-colors cursor-pointer text-left"
                    >
                      {cat.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Support + Payment Badges */}
            <div className="lg:col-span-2 space-y-2.5">
              <h3 className="text-sm font-bold text-white">Customer Support</h3>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-emerald-100/90">
                <button
                  type="button"
                  onClick={() =>
                    setInfoModal({
                      title: 'Frequently Asked Questions',
                      body: 'All Karar Matab remedies are 100% herbal. Orders above Rs. 2,000 qualify for free nationwide Cash on Delivery within 2–4 working days.',
                    })
                  }
                  className="hover:text-[#E5C143] transition-colors cursor-pointer"
                >
                  FAQs
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setInfoModal({
                      title: 'Shipping & Returns',
                      body: 'Parcels are sealed and dispatched within 24 hours. Cash on Delivery is available nationwide, with easy 7-day replacement for any transit damage.',
                    })
                  }
                  className="hover:text-[#E5C143] transition-colors cursor-pointer"
                >
                  Shipping &amp; Returns
                </button>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <span className="px-2 py-1 rounded bg-white text-[#1A1F71] text-[10px] font-extrabold tracking-tight">
                  VISA
                </span>
                <span className="px-2 py-1 rounded bg-white text-[#EB001B] text-[10px] font-extrabold tracking-tight flex items-center gap-0.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EB001B] inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F79E1B] -ml-1 inline-block" />
                </span>
                <span className="px-2 py-1 rounded bg-[#006FCF] text-white text-[9px] font-extrabold tracking-tight">
                  AMEX
                </span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="lg:col-span-3 space-y-2.5">
              <h3 className="text-sm font-bold text-white">Newsletter</h3>
              {newsletterDone ? (
                <div className="p-2.5 rounded-lg bg-white/10 text-xs text-[#E5C143] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Subscribed to Karar Matab herbal updates!</span>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newsletterEmail.trim()) {
                      setNewsletterDone(true);
                      setNewsletterEmail('');
                    }
                  }}
                  className="flex items-stretch h-10 rounded-lg overflow-hidden bg-white"
                >
                  <input
                    required
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Sign up newsletter"
                    aria-label="Email address for newsletter"
                    className="flex-1 min-w-0 px-3 text-xs text-stone-800 placeholder:text-stone-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="w-10 bg-[#E5C143] hover:bg-[#D8B135] text-[#112A1B] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-40 bg-[#064E2B] text-white px-4 py-3 rounded-xl shadow-xl border border-[#E5C143]/40 flex items-center gap-3 text-xs sm:text-sm">
          <CheckCircle2 className="w-4 h-4 text-[#E5C143] shrink-0" />
          <span className="font-medium">{toastMsg}</span>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="text-[#E5C143] font-bold underline underline-offset-2 ml-1 cursor-pointer whitespace-nowrap"
          >
            View Cart
          </button>
        </div>
      )}

      {/* Info Modal for About / FAQs / Shipping / Policies */}
      {infoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]">
          <div role="dialog" aria-modal="true" className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="px-5 py-4 bg-[#064E2B] text-white flex items-center justify-between">
              <h3 className="text-base font-bold">{infoModal.title}</h3>
              <button type="button" onClick={() => setInfoModal(null)} className="p-1 hover:bg-white/10 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <p className="text-sm text-stone-700 leading-relaxed">{infoModal.body}</p>
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                className="w-full py-2.5 rounded-lg bg-[#064E2B] text-white text-sm font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Modals & Drawers */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
        onClearCart={() => setCart([])}
        onOpenWhatsApp={() => {
          setCartOpen(false);
          setWhatsappOpen(true);
        }}
      />

      <CustomBasketModal
        preset={activeBasketPreset}
        allProducts={CATALOG_PRODUCTS}
        onClose={() => setActiveBasketPreset(null)}
        onAddBasketToCart={addCustomBasketToCart}
      />

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={addProductToCart}
      />

      <RemedySessionModal
        open={remedyOpen}
        onClose={() => setRemedyOpen(false)}
      />

      <WhatsAppOrderModal
        open={whatsappOpen}
        onClose={() => setWhatsappOpen(false)}
        items={cart}
      />

      <UpcomingModal
        item={activeUpcoming}
        onClose={() => setActiveUpcoming(null)}
      />

      <BlogModal
        open={blogOpen}
        onClose={() => setBlogOpen(false)}
      />
    </div>
  );
}
