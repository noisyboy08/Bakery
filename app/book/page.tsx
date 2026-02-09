"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarDays, Clock, Users, CheckCircle2, ArrowLeft } from "lucide-react";
import { timeSlots } from "@/lib/data";

export default function BookTablePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    occasion: "",
    requests: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      errs.email = "Enter a valid email";
    if (!formData.phone.trim()) errs.phone = "Phone number is required";
    else if (!/^\+?[\d\s-]{8,15}$/.test(formData.phone))
      errs.phone = "Enter a valid phone number";
    if (!formData.date) errs.date = "Please select a date";
    if (!formData.time) errs.time = "Please select a time";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split("T")[0];

  if (submitted) {
    return (
      <main className="bg-brand-cream min-h-screen">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-20 text-center">
          <div className="bg-white rounded-3xl sm:rounded-5xl p-6 sm:p-12 shadow-lg">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <CheckCircle2 size={32} className="text-green-500 sm:hidden" />
              <CheckCircle2 size={40} className="text-green-500 hidden sm:block" />
            </div>
            <h1 className="font-fredoka text-2xl sm:text-3xl md:text-4xl font-bold text-brand-brown mb-3 sm:mb-4">
              Table Booked!
            </h1>
            <p className="text-brand-brown-light text-base sm:text-lg mb-2">
              Thank you, <strong>{formData.name}</strong>!
            </p>
            <p className="text-brand-brown-light text-sm sm:text-base mb-6 sm:mb-8">
              Your table for <strong>{formData.guests} guest{Number(formData.guests) !== 1 ? "s" : ""}</strong> has
              been reserved on <strong>{new Date(formData.date).toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</strong> at <strong>{formData.time}</strong>.
            </p>
            <p className="text-brand-brown-light text-xs sm:text-sm mb-6 sm:mb-8">
              A confirmation has been sent to <strong>{formData.email}</strong>.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link
                href="/"
                className="bg-brand-yellow text-brand-brown rounded-full px-6 sm:px-8 py-3 font-bold text-sm hover:brightness-110 transition"
              >
                Back to Home
              </Link>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: "", email: "", phone: "", date: "", time: "", guests: "2", occasion: "", requests: "" });
                }}
                className="border-2 border-brand-brown text-brand-brown rounded-full px-6 sm:px-8 py-3 font-bold text-sm hover:bg-brand-brown hover:text-white transition"
              >
                Book Another Table
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-brand-cream min-h-screen">
      {/* Hero Banner */}
      <div className="bg-brand-brown bg-dots py-10 sm:py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-4 sm:mb-6 transition">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <h1 className="font-fredoka text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4">
            Book a <span className="text-brand-yellow">Table</span>
          </h1>
          <p className="text-white/60 max-w-md mx-auto text-sm sm:text-base">
            Reserve your spot at Bakelpv and enjoy freshly baked treats in our cozy cafe.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 -mt-6 sm:-mt-8 relative z-10 pb-12 sm:pb-20">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl sm:rounded-4xl shadow-xl p-5 sm:p-8 md:p-12"
        >
          {/* Date, Time, Guests row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mb-6 sm:mb-8">
            <div>
              <label className="flex items-center gap-2 text-brand-brown font-semibold text-sm mb-2">
                <CalendarDays size={16} /> Date
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={today}
                className={`w-full border-2 ${errors.date ? "border-red-400" : "border-card-beige"} rounded-xl px-4 py-3 text-brand-brown focus:outline-none focus:border-brand-yellow transition`}
              />
              {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
            </div>
            <div>
              <label className="flex items-center gap-2 text-brand-brown font-semibold text-sm mb-2">
                <Clock size={16} /> Time
              </label>
              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
                className={`w-full border-2 ${errors.time ? "border-red-400" : "border-card-beige"} rounded-xl px-4 py-3 text-brand-brown focus:outline-none focus:border-brand-yellow transition bg-white`}
              >
                <option value="">Select time</option>
                {timeSlots.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time}</p>}
            </div>
            <div>
              <label className="flex items-center gap-2 text-brand-brown font-semibold text-sm mb-2">
                <Users size={16} /> Guests
              </label>
              <select
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                className="w-full border-2 border-card-beige rounded-xl px-4 py-3 text-brand-brown focus:outline-none focus:border-brand-yellow transition bg-white"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Personal info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
            <div>
              <label className="text-brand-brown font-semibold text-sm mb-2 block">Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                className={`w-full border-2 ${errors.name ? "border-red-400" : "border-card-beige"} rounded-xl px-4 py-3 text-brand-brown placeholder:text-brand-brown/30 focus:outline-none focus:border-brand-yellow transition`}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="text-brand-brown font-semibold text-sm mb-2 block">Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                className={`w-full border-2 ${errors.email ? "border-red-400" : "border-card-beige"} rounded-xl px-4 py-3 text-brand-brown placeholder:text-brand-brown/30 focus:outline-none focus:border-brand-yellow transition`}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
            <div>
              <label className="text-brand-brown font-semibold text-sm mb-2 block">Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={handleChange}
                className={`w-full border-2 ${errors.phone ? "border-red-400" : "border-card-beige"} rounded-xl px-4 py-3 text-brand-brown placeholder:text-brand-brown/30 focus:outline-none focus:border-brand-yellow transition`}
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>
            <div>
              <label className="text-brand-brown font-semibold text-sm mb-2 block">Occasion (Optional)</label>
              <select
                name="occasion"
                value={formData.occasion}
                onChange={handleChange}
                className="w-full border-2 border-card-beige rounded-xl px-4 py-3 text-brand-brown focus:outline-none focus:border-brand-yellow transition bg-white"
              >
                <option value="">Select occasion</option>
                <option value="birthday">Birthday</option>
                <option value="anniversary">Anniversary</option>
                <option value="date">Date Night</option>
                <option value="business">Business Meeting</option>
                <option value="family">Family Gathering</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          {/* Special requests */}
          <div className="mb-8">
            <label className="text-brand-brown font-semibold text-sm mb-2 block">
              Special Requests (Optional)
            </label>
            <textarea
              name="requests"
              placeholder="Any dietary restrictions, allergies, or special arrangements..."
              value={formData.requests}
              onChange={handleChange}
              rows={4}
              className="w-full border-2 border-card-beige rounded-xl px-4 py-3 text-brand-brown placeholder:text-brand-brown/30 focus:outline-none focus:border-brand-yellow transition resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-brand-yellow text-brand-brown rounded-full py-4 font-bold text-lg hover:brightness-110 transition shadow-lg"
          >
            Reserve My Table
          </button>

          <p className="text-brand-brown/40 text-xs text-center mt-4">
            We&apos;ll send a confirmation to your email. Free cancellation up to 2 hours before.
          </p>
        </form>
      </div>
    </main>
  );
}
