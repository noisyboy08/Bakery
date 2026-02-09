"use client";

import Link from "next/link";
import { ArrowLeft, Heart, Award, Clock, Users } from "lucide-react";

const stats = [
  { icon: <Heart size={24} />, value: "10K+", label: "Happy Customers" },
  { icon: <Award size={24} />, value: "50+", label: "Recipes" },
  { icon: <Clock size={24} />, value: "15+", label: "Years of Baking" },
  { icon: <Users size={24} />, value: "25+", label: "Team Members" },
];

const team = [
  {
    name: "Chef Maria",
    role: "Head Baker",
    avatar: "https://ui-avatars.com/api/?name=Chef+Maria&size=200&background=F4C542&color=2B1B18&bold=true",
    bio: "With 20 years of experience, Maria creates magic with every recipe.",
  },
  {
    name: "Raj Kumar",
    role: "Pastry Chef",
    avatar: "https://ui-avatars.com/api/?name=Raj+Kumar&size=200&background=FFD8C2&color=2B1B18&bold=true",
    bio: "Specializing in French pastries and artisan breads since 2010.",
  },
  {
    name: "Sarah Chen",
    role: "Dessert Specialist",
    avatar: "https://ui-avatars.com/api/?name=Sarah+Chen&size=200&background=FF9EAA&color=2B1B18&bold=true",
    bio: "Creates stunning desserts that are as beautiful as they are delicious.",
  },
  {
    name: "David Park",
    role: "Cafe Manager",
    avatar: "https://ui-avatars.com/api/?name=David+Park&size=200&background=AEE2FF&color=2B1B18&bold=true",
    bio: "Ensures every guest has a warm and memorable experience.",
  },
];

const values = [
  {
    emoji: "🌾",
    title: "Quality Ingredients",
    desc: "We source only the finest, freshest ingredients from trusted local suppliers.",
  },
  {
    emoji: "👨‍🍳",
    title: "Handcrafted with Love",
    desc: "Every item is made by hand using traditional techniques and recipes.",
  },
  {
    emoji: "🌿",
    title: "Sustainability",
    desc: "We use eco-friendly packaging and minimize waste in our production.",
  },
  {
    emoji: "❤️",
    title: "Community First",
    desc: "We support local charities and host free baking workshops for kids.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-brand-cream min-h-screen">
      {/* Hero */}
      <div className="bg-brand-brown bg-dots py-10 sm:py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-4 sm:mb-6 transition">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <h1 className="font-fredoka text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4">
            About <span className="text-brand-yellow">Bakelpv</span>
          </h1>
          <p className="text-white/60 max-w-lg mx-auto text-sm sm:text-lg">
            Our story, baked with love since 2010.
          </p>
        </div>
      </div>

      {/* Our Story */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-10 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center mb-12 sm:mb-20">
          <div>
            <h2 className="font-fredoka text-2xl sm:text-3xl md:text-4xl font-bold text-brand-brown mb-4 sm:mb-6">
              From a Small Oven to <br className="hidden sm:block" />Your Favorite Bakery
            </h2>
            <p className="text-brand-brown-light text-sm sm:text-base leading-relaxed mb-3 sm:mb-4">
              Bakelpv started in 2010 as a small home bakery run by Chef Maria from her kitchen. 
              What began as a passion project — baking cookies and bread for friends and family — 
              quickly grew into a beloved neighborhood bakery.
            </p>
            <p className="text-brand-brown-light text-sm sm:text-base leading-relaxed mb-3 sm:mb-4">
              Today, we serve hundreds of customers daily from our cozy cafe, 
              offering everything from artisan breads and pastries to custom celebration cakes. 
              But one thing hasn&apos;t changed — every item is still made with the same love 
              and care as that very first batch.
            </p>
            <p className="text-brand-brown-light text-sm sm:text-base leading-relaxed">
              We believe that great baking starts with great ingredients and ends with 
              a smile on your face. That&apos;s the Bakelpv promise.
            </p>
          </div>
          <div className="relative">
            <div className="rounded-3xl sm:rounded-4xl overflow-hidden border-2 sm:border-4 border-white shadow-xl">
              <img
                src="/img/working%20.png"
                alt="Our bakery"
                className="w-full h-56 sm:h-80 object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-2 sm:-bottom-6 sm:-right-6 w-20 h-20 sm:w-32 sm:h-32 bg-brand-yellow rounded-2xl sm:rounded-3xl flex items-center justify-center text-3xl sm:text-5xl shadow-lg">
              🍞
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 mb-12 sm:mb-20">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-3xl sm:rounded-4xl p-5 sm:p-8 text-center hover:shadow-lg transition"
            >
              <div className="w-10 h-10 sm:w-14 sm:h-14 bg-brand-yellow/20 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 text-brand-brown">
                {stat.icon}
              </div>
              <p className="font-fredoka text-2xl sm:text-3xl font-bold text-brand-brown mb-0.5 sm:mb-1">
                {stat.value}
              </p>
              <p className="text-brand-brown/50 text-xs sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Our Values */}
        <div className="mb-12 sm:mb-20">
          <h2 className="font-fredoka text-2xl sm:text-3xl md:text-4xl font-bold text-brand-brown text-center mb-8 sm:mb-12">
            Our <span className="badge-box">Values</span>
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-3xl sm:rounded-4xl p-4 sm:p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <span className="text-3xl sm:text-4xl mb-2 sm:mb-4 block">{v.emoji}</span>
                <h3 className="font-fredoka text-sm sm:text-lg font-bold text-brand-brown mb-1 sm:mb-2">
                  {v.title}
                </h3>
                <p className="text-brand-brown/60 text-xs sm:text-sm leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Our Team */}
        <div className="mb-12 sm:mb-20">
          <h2 className="font-fredoka text-2xl sm:text-3xl md:text-4xl font-bold text-brand-brown text-center mb-8 sm:mb-12">
            Meet Our <span className="badge-box">Team</span>
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-3xl sm:rounded-4xl p-4 sm:p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full overflow-hidden mx-auto mb-3 sm:mb-4 border-2 sm:border-4 border-card-beige">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-fredoka text-sm sm:text-lg font-bold text-brand-brown mb-0.5 sm:mb-1">
                  {member.name}
                </h3>
                <p className="text-brand-yellow text-xs sm:text-sm font-semibold mb-1 sm:mb-2">
                  {member.role}
                </p>
                <p className="text-brand-brown/50 text-[10px] sm:text-xs leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-brand-brown rounded-3xl sm:rounded-5xl p-6 sm:p-12 text-center bakery-pattern">
          <h2 className="font-fredoka text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
            Come Visit Us!
          </h2>
          <p className="text-white/60 max-w-md mx-auto mb-6 sm:mb-8 text-sm sm:text-base">
            We&apos;d love to welcome you to our bakery. Stop by for a fresh pastry and a cup of coffee!
          </p>
          <div className="flex gap-3 sm:gap-4 justify-center flex-wrap">
            <Link
              href="/book"
              className="bg-brand-yellow text-brand-brown rounded-full px-6 sm:px-8 py-3 font-bold text-sm hover:brightness-110 transition"
            >
              Book a Table
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white rounded-full px-6 sm:px-8 py-3 font-bold text-sm hover:bg-white hover:text-brand-brown transition"
            >
              Get Directions
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
