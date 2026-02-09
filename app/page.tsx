"use client";

import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Star,
  ArrowRight,
  Mail,
  MapPin,
} from "lucide-react";

/* ───────────────────────────── SECTION 2: HERO ───────────────────────────── */
function Hero() {
  return (
    <section className="bg-brand-brown bg-dots relative overflow-hidden min-h-[70vh] sm:min-h-[85vh] flex flex-col justify-center">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-[0.8fr_2.4fr_0.8fr] items-center gap-4 relative z-10 py-8 sm:py-10">
        {/* Left Info */}
        <div className="hidden sm:flex flex-col gap-6 text-white/70 text-sm">
          <div>
            <p className="text-xs uppercase tracking-widest text-white/40 mb-1">
              Email
            </p>
            <p className="flex items-center gap-2">
              <Mail size={14} />
              hello@bakelpv.com
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-white/40 mb-1">
              Location
            </p>
            <p className="flex items-center gap-2">
              <MapPin size={14} />
              123 Baker&apos;s street, Delhi, IND
            </p>
          </div>
        </div>

        {/* Center */}
        <div className="text-center">
          <h1 className="font-fredoka text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-4 sm:mb-6">
            Freshly{" "}
            <span className="text-brand-yellow">Baked</span>
            <br />
            Goodness, Every Day
          </h1>
          <div className="relative mx-auto max-w-[260px] sm:max-w-[380px]">
            <img
              src="/img/hero%20section%20cake%20.png"
              alt="Stacked Chocolate Cookies"
              className="w-full h-auto object-contain animate-float drop-shadow-2xl"
            />
          </div>
          {/* Mobile-only CTA */}
          <div className="sm:hidden mt-6 flex flex-col items-center gap-3">
            <Link
              href="/products"
              className="bg-brand-yellow text-brand-brown rounded-full px-8 py-3 font-bold text-sm hover:brightness-110 transition"
            >
              Order Now
            </Link>
            <p className="text-white/50 text-xs max-w-[240px]">
              From warm breads to delightful pastries, fresh goodness every day.
            </p>
          </div>
        </div>

        {/* Right Info */}
        <div className="hidden sm:flex flex-col gap-4 text-right">
          <p className="text-white/70 text-sm leading-relaxed max-w-[240px] ml-auto">
            From warm breads to delightful pastries, we&apos;re
            dedicated to bringing you fresh, wholesome, and
            delicious baked goods.
          </p>
          <Link
            href="/products"
            className="bg-brand-yellow text-brand-brown rounded-full px-8 py-3 font-bold text-sm inline-block ml-auto hover:brightness-110 transition"
          >
            Order Now
          </Link>
        </div>
      </div>

      {/* Bottom cookie decoration */}
      <img
        src="/img/cookies%20anime%202%20.png"
        alt=""
        className="absolute bottom-10 left-4 w-36 md:w-44 lg:w-52 animate-float-slow hidden sm:block"
      />

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 w-full leading-[0]">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80 C 180 40, 360 80, 540 40 C 720 80, 900 40, 1080 80 C 1260 40, 1440 80, 1440 80 L 1440 120 L 0 120 Z"
            fill="#FFFCF5"
          />
        </svg>
      </div>
    </section>
  );
}

/* ───────────────────────── SECTION 3: CREATIONS CAROUSEL ───────────────────── */
const creations = [
  { title: "Cupcakes", img: "/img/Cupcakes.png", bg: "bg-card-peach", slug: "chocolate-cupcakes" },
  { title: "Peanut Cookies", img: "/img/Peanut Cookies.png", bg: "bg-card-pink", slug: "peanut-cookies" },
  { title: "Doughnuts", img: "/img/donuts.png", bg: "bg-card-orange", slug: "glazed-doughnuts" },
  { title: "Biscuit Dough", img: "/img/biscuit dough.png", bg: "bg-card-blue", slug: "biscuit-dough" },
];

function Creations() {
  return (
    <section className="bg-brand-cream py-12 sm:py-20" id="products">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 sm:mb-12 gap-4">
          <h2 className="font-fredoka text-2xl sm:text-4xl md:text-5xl font-bold text-brand-brown">
            <span className="badge-box mr-2">Explore</span> Our Delicious
            <br />
            Creations
          </h2>
          <p className="text-brand-brown-light text-sm max-w-xs leading-relaxed hidden sm:block">
            We take pride in every loaf, pastry, and treat —
            dedicated to bringing you fresh, wholesome, and
            delicious baked goods.
          </p>
        </div>

        {/* Cards */}
        <div className="relative">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5">
            {creations.map((item) => (
              <Link
                key={item.title}
                href={`/products/${item.slug}`}
                className={`${item.bg} rounded-3xl sm:rounded-4xl p-4 sm:p-6 flex flex-col items-center justify-between min-h-[220px] sm:min-h-[320px] group hover:-translate-y-2 transition-transform duration-300`}
              >
                <div className="flex-1 flex items-center justify-center py-2 sm:py-4">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-24 h-24 sm:w-36 sm:h-36 object-contain drop-shadow-lg group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="flex items-center justify-between w-full gap-1">
                  <h3 className="font-fredoka text-sm sm:text-lg font-semibold text-brand-brown leading-tight">
                    {item.title}
                  </h3>
                  <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/50 flex items-center justify-center group-hover:bg-white transition flex-shrink-0">
                    <ArrowRight size={14} className="text-brand-brown sm:hidden" />
                    <ArrowRight size={16} className="text-brand-brown hidden sm:block" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Navigation arrows */}
          <Link
            href="/products"
            className="absolute -left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg items-center justify-center hover:bg-brand-yellow transition hidden md:flex"
          >
            <ChevronLeft size={20} className="text-brand-brown" />
          </Link>
          <Link
            href="/products"
            className="absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg items-center justify-center hover:bg-brand-yellow transition hidden md:flex"
          >
            <ChevronRight size={20} className="text-brand-brown" />
          </Link>
        </div>

        {/* Mobile "View All" link */}
        <div className="sm:hidden text-center mt-6">
          <Link
            href="/products"
            className="text-brand-brown font-bold text-sm inline-flex items-center gap-1 hover:text-brand-brown-light transition"
          >
            View All Products <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── SECTION 4: OUR STORY ───────────────────────── */
function OurStory() {
  return (
    <section className="bg-brand-cream py-12 sm:py-20 relative overflow-hidden" id="about-us">
      <div className="max-w-[780px] mx-auto px-4 sm:px-6 text-center relative z-10">
        <h2 className="font-fredoka text-2xl sm:text-4xl md:text-5xl font-bold text-brand-brown mb-5 sm:mb-8">
          Our Story,{" "}
          <span className="badge-box">Baked</span> with Love
        </h2>
        <p className="text-brand-brown-light text-base sm:text-lg leading-relaxed sm:leading-[2] font-jakarta">
          Since our first loaf came out of the oven, we&apos;ve been
          dedicated to bringing you fresh, wholesome, and delicious
          baked goods. Every recipe is made from scratch using
          premium ingredients and lots of love.
        </p>
      </div>

      {/* Floating cookie decorations - hidden on small screens */}
      <img
        src="/img/cookies%20anime.png"
        alt=""
        className="absolute bottom-4 left-8 w-28 opacity-30 animate-float-slow hidden md:block"
      />
    </section>
  );
}

/* ───────────────────── SECTION 5: CRAFTED MENUS ───────────────────── */
const menuCategoriesLeft = [
  { icon: "🥖", label: "Appetizers" },
  { icon: "🍽️", label: "Main Courses" },
  { icon: "🍰", label: "Desserts" },
];

const menuCategoriesRight = [
  { icon: "☕", label: "Beverages" },
  { icon: "🍪", label: "Seasonal Sweets" },
  { icon: "🥤", label: "Soft Drinks" },
];

function CraftedMenus() {
  return (
    <section className="bg-brand-cream py-6 sm:py-8 px-3 sm:px-4 md:px-8">
      <div className="max-w-[1320px] mx-auto relative bg-gradient-to-br from-card-peach via-card-beige to-card-peach rounded-3xl sm:rounded-5xl p-5 sm:p-8 md:p-14 overflow-visible">
        {/* Left cookie decoration - hidden on mobile */}
        <img
          src="/img/cookies%20anime.png"
          alt=""
          className="absolute -left-4 md:-left-6 -top-8 md:-top-12 w-36 md:w-44 lg:w-52 xl:w-60 animate-float-slow hidden md:block z-10"
        />
        {/* Heading */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="font-fredoka text-2xl sm:text-3xl md:text-5xl font-bold text-brand-brown mb-3 sm:mb-4">
            Crafted Menus for Every{" "}
            <span className="badge-box-dark">Moment</span>
          </h2>
          <p className="text-brand-brown-light text-xs sm:text-sm max-w-md mx-auto">
            From warm appetizers to sweet desserts, we offer a curated
            selection of delights, perfect for any time of day.
          </p>
        </div>

        {/* Mobile: 2-col grid of all categories. Desktop: 3-col with center image */}
        <div className="hidden sm:grid sm:grid-cols-3 gap-8 items-center mb-10">
          {/* Left Categories */}
          <div className="flex flex-col gap-4">
            {menuCategoriesLeft.map((cat) => (
              <Link
                key={cat.label}
                href="/menu"
                className="flex items-center gap-3 bg-white/60 rounded-2xl px-5 py-4 hover:bg-white transition cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-brand-brown flex items-center justify-center">
                  <Check size={16} className="text-brand-yellow" />
                </div>
                <span className="font-fredoka font-semibold text-brand-brown">
                  {cat.label}
                </span>
              </Link>
            ))}
          </div>

          {/* Center Image */}
          <div className="flex justify-center">
            <img
              src="/img/biscuit%20dough.png"
              alt="Delicious Treats"
              className="w-[22rem] md:w-[30rem] lg:w-[36rem] xl:w-[42rem] max-w-full h-auto object-contain drop-shadow-xl animate-float"
            />
          </div>

          {/* Right Categories */}
          <div className="flex flex-col gap-4">
            {menuCategoriesRight.map((cat) => (
              <Link
                key={cat.label}
                href="/menu"
                className="flex items-center gap-3 bg-white/60 rounded-2xl px-5 py-4 hover:bg-white transition cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-brand-brown flex items-center justify-center">
                  <Check size={16} className="text-brand-yellow" />
                </div>
                <span className="font-fredoka font-semibold text-brand-brown">
                  {cat.label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile layout: center image + 2-col categories */}
        <div className="sm:hidden mb-8">
          <div className="flex justify-center mb-6">
            <img
              src="/img/biscuit%20dough.png"
              alt="Delicious Treats"
              className="w-48 h-auto object-contain drop-shadow-xl"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[...menuCategoriesLeft, ...menuCategoriesRight].map((cat) => (
              <Link
                key={cat.label}
                href="/menu"
                className="flex items-center gap-2 bg-white/60 rounded-xl px-3 py-3 hover:bg-white transition"
              >
                <div className="w-6 h-6 rounded-full bg-brand-brown flex items-center justify-center flex-shrink-0">
                  <Check size={12} className="text-brand-yellow" />
                </div>
                <span className="font-fredoka font-semibold text-brand-brown text-xs">
                  {cat.label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Order Now Button */}
        <div className="text-center">
          <Link
            href="/products"
            className="inline-block bg-brand-brown text-white rounded-full px-8 sm:px-10 py-3 sm:py-3.5 font-bold text-sm hover:bg-black transition"
          >
            Order Now
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ───────────────── SECTION 6: PASSION & PURPOSE ───────────────── */
function PassionPurpose() {
  return (
    <section className="bg-brand-cream py-6 sm:py-10 px-3 sm:px-4 md:px-8">
      <div className="max-w-[1320px] mx-auto relative bg-brand-brown bakery-pattern rounded-3xl sm:rounded-5xl overflow-hidden sm:overflow-visible">
        {/* Decorative croissant - hidden on mobile */}
        <div className="hidden sm:flex absolute top-2 right-2 md:top-4 md:right-4 w-28 h-28 md:w-36 md:h-36 lg:w-40 lg:h-40 rounded-full bg-brand-yellow/20 border-2 md:border-4 border-brand-yellow items-center justify-center text-5xl md:text-6xl lg:text-7xl z-10">
          <span aria-hidden>🥐</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-stretch gap-0">
          {/* Left: Image */}
          <div className="w-full sm:w-[42%] flex items-center justify-center p-4 sm:p-6 md:p-8">
            <div className="w-full max-w-md aspect-[4/3] rounded-2xl border-2 md:border-4 border-white overflow-hidden bg-brand-brown-medium shadow-lg">
              <img
                src="/img/working%20.png"
                alt="Baker kneading dough"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right: Text */}
          <div className="w-full sm:w-[58%] flex flex-col justify-center text-left pb-8 sm:py-10 px-4 sm:px-6 md:px-10 lg:px-14">
            <h2 className="font-fredoka text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4 leading-tight">
              Baking with
              <br />
              Passion &amp; Purpose
            </h2>
            <p className="text-white/70 text-sm md:text-base leading-relaxed mb-5 sm:mb-6 max-w-lg">
              Our master bakers pour their heart into every creation,
              ensuring quality and taste that speaks for itself. From
              the finest flour to the freshest ingredients, every detail
              matters.
            </p>
            <Link
              href="/about"
              className="bg-brand-yellow text-brand-brown rounded-full px-6 sm:px-8 py-2.5 sm:py-3 font-bold text-sm w-fit hover:brightness-110 transition"
            >
              Read More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────── SECTION 7: OFFERS & DEALS ───────────────── */
function OffersDeals() {
  return (
    <section className="bg-brand-cream py-6 sm:py-8 px-3 sm:px-4 md:px-8">
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 sm:grid-cols-[1.4fr_1fr] gap-4 sm:gap-5">
        {/* Left Card */}
        <div className="bg-card-peach rounded-3xl sm:rounded-5xl p-6 sm:p-8 md:p-10 flex flex-col sm:flex-row items-end sm:items-center gap-4 sm:gap-6 relative overflow-hidden sm:overflow-visible min-h-[280px] sm:min-h-[340px]">
          <div className="flex-1 z-10">
            <h3 className="font-fredoka text-2xl sm:text-3xl md:text-4xl font-bold text-brand-brown mb-3 sm:mb-4 leading-tight">
              Sweet Deals,
              <br />
              Fresh Savings
            </h3>
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="toggle-switch" />
              <span className="text-brand-brown/70 text-sm font-medium">
                Notify me
              </span>
            </div>
          </div>
          <div className="relative w-48 sm:w-80 md:w-96 lg:w-[28rem] flex-shrink-0 self-center sm:self-end -mb-2 sm:-mb-6">
            <img
              src="/img/girl.png"
              alt="Happy Customer"
              className="w-full h-auto max-h-[280px] sm:max-h-[400px] md:max-h-[440px] lg:max-h-[480px] object-contain object-bottom rounded-2xl"
            />
          </div>
        </div>

        {/* Right Card */}
        <div className="bg-card-beige rounded-3xl sm:rounded-5xl p-6 sm:p-8 md:p-10 flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[280px] sm:min-h-[340px]">
          <div className="bg-brand-brown text-white text-xs font-bold px-4 py-1.5 rounded-md mb-4 inline-block">
            10% OFF
          </div>
          <h3 className="font-fredoka text-xl sm:text-2xl md:text-3xl font-bold text-brand-brown mb-2 leading-tight">
            All Cakes
            <br />
            (Weekends)
          </h3>
          <p className="text-brand-brown-light text-xs sm:text-sm mb-4 sm:mb-6">
            Celebrate your weekends with sweetness.
          </p>
          <img
            src="/img/donuts.png"
            alt="Chocolate donut"
            className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-28 h-28 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-white/50"
          />
          <div className="flex gap-2 sm:gap-3 relative z-10">
            <Link
              href="/products"
              className="bg-brand-brown text-white rounded-full px-4 sm:px-6 py-2 sm:py-2.5 font-bold text-xs hover:bg-black transition"
            >
              Order Cake
            </Link>
            <Link
              href="/menu"
              className="border-2 border-brand-brown text-brand-brown rounded-full px-4 sm:px-6 py-2 sm:py-2.5 font-bold text-xs hover:bg-brand-brown hover:text-white transition"
            >
              View Menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────── SECTION 8: TESTIMONIALS ───────────────── */
const testimonials = [
  {
    name: "Sarah J.",
    text: "Absolutely delicious! The best bakery in town. Every bite feels like heaven.",
    bg: "bg-card-sage",
    avatar: "https://ui-avatars.com/api/?name=Sarah+J&size=128&background=8B7355&color=fff&bold=true",
  },
  {
    name: "Mike T.",
    text: "Their chocolate cookies are to die for! I order every single week without fail.",
    bg: "bg-card-pink",
    avatar: "https://ui-avatars.com/api/?name=Mike+T&size=128&background=8B7355&color=fff&bold=true",
  },
  {
    name: "Emily R.",
    text: "The cupcakes are gorgeous and taste even better than they look. Highly recommend!",
    bg: "bg-card-rust",
    avatar: "https://ui-avatars.com/api/?name=Emily+R&size=128&background=8B7355&color=fff&bold=true",
  },
  {
    name: "James L.",
    text: "Fresh bread every morning! Bakelpv has become a daily ritual for our family.",
    bg: "bg-card-blue",
    avatar: "https://ui-avatars.com/api/?name=James+L&size=128&background=8B7355&color=fff&bold=true",
  },
];

function Testimonials() {
  return (
    <section className="bg-brand-cream py-12 sm:py-20" id="reviews">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
        <h2 className="font-fredoka text-2xl sm:text-3xl md:text-5xl font-bold text-brand-brown text-center mb-8 sm:mb-14">
          Sweet Words from Our{" "}
          <span className="badge-box">Community</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className={`${t.bg} rounded-3xl sm:rounded-4xl p-4 sm:p-6 flex flex-col items-center text-center min-h-[220px] sm:min-h-[320px] justify-between`}
            >
              <div className="flex gap-0.5 mb-2 sm:mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="text-brand-yellow fill-brand-yellow sm:w-4 sm:h-4" />
                ))}
              </div>
              <p className="text-brand-brown text-xs sm:text-sm leading-relaxed font-medium flex-1 flex items-center">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="mt-2 sm:mt-4">
                <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-white mx-auto mb-1 sm:mb-2 bg-brand-brown/10">
                  <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                </div>
                <p className="font-fredoka font-semibold text-brand-brown text-xs sm:text-sm">{t.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════ MAIN PAGE ═══════════════════════════ */
export default function Home() {
  return (
    <main>
      <Hero />
      <Creations />
      <OurStory />
      <CraftedMenus />
      <PassionPurpose />
      <OffersDeals />
      <Testimonials />
    </main>
  );
}
