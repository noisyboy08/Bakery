"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin, Mail, Phone, Clock, CheckCircle2, Send } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      errs.email = "Enter a valid email";
    if (!formData.subject.trim()) errs.subject = "Subject is required";
    if (!formData.message.trim()) errs.message = "Message is required";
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
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  return (
    <main className="bg-brand-cream min-h-screen">
      {/* Hero */}
      <div className="bg-brand-brown bg-dots py-10 sm:py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-4 sm:mb-6 transition">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <h1 className="font-fredoka text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4">
            Get in <span className="text-brand-yellow">Touch</span>
          </h1>
          <p className="text-white/60 max-w-md mx-auto text-sm sm:text-base">
            Have a question, feedback, or want to place a special order? We&apos;d love to hear from you!
          </p>
        </div>
      </div>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-6 sm:gap-8">
          {/* Contact Info Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-5">
            <div className="bg-white rounded-2xl sm:rounded-4xl p-4 sm:p-6 hover:shadow-md transition">
              <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-brand-yellow/20 rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-brand-brown sm:hidden" />
                  <MapPin size={22} className="text-brand-brown hidden sm:block" />
                </div>
                <div>
                  <h3 className="font-fredoka font-bold text-brand-brown mb-0.5 sm:mb-1 text-sm sm:text-base">Visit Us</h3>
                  <p className="text-brand-brown/60 text-xs sm:text-sm leading-relaxed">
                    123 Baker Street, Sweet City<br />
                    New Delhi, India 110001
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-4xl p-4 sm:p-6 hover:shadow-md transition">
              <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-brand-yellow/20 rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Mail size={18} className="text-brand-brown sm:hidden" />
                  <Mail size={22} className="text-brand-brown hidden sm:block" />
                </div>
                <div>
                  <h3 className="font-fredoka font-bold text-brand-brown mb-0.5 sm:mb-1 text-sm sm:text-base">Email Us</h3>
                  <p className="text-brand-brown/60 text-xs sm:text-sm">hello@bakelpv.com</p>
                  <p className="text-brand-brown/60 text-xs sm:text-sm">orders@bakelpv.com</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-4xl p-4 sm:p-6 hover:shadow-md transition">
              <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-brand-yellow/20 rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Phone size={18} className="text-brand-brown sm:hidden" />
                  <Phone size={22} className="text-brand-brown hidden sm:block" />
                </div>
                <div>
                  <h3 className="font-fredoka font-bold text-brand-brown mb-0.5 sm:mb-1 text-sm sm:text-base">Call Us</h3>
                  <p className="text-brand-brown/60 text-xs sm:text-sm">+91 98765 43210</p>
                  <p className="text-brand-brown/60 text-xs sm:text-sm">+91 98765 43211</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-4xl p-4 sm:p-6 hover:shadow-md transition">
              <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-brand-yellow/20 rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Clock size={18} className="text-brand-brown sm:hidden" />
                  <Clock size={22} className="text-brand-brown hidden sm:block" />
                </div>
                <div>
                  <h3 className="font-fredoka font-bold text-brand-brown mb-0.5 sm:mb-1 text-sm sm:text-base">Hours</h3>
                  <div className="text-brand-brown/60 text-xs sm:text-sm space-y-0.5 sm:space-y-1">
                    <p>Mon-Fri: 7AM - 9PM</p>
                    <p>Sat: 8AM - 10PM</p>
                    <p>Sun: 8AM - 8PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map placeholder - full width on mobile */}
            <div className="bg-brand-brown rounded-2xl sm:rounded-4xl p-1 overflow-hidden col-span-2 lg:col-span-1">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.123456!2d77.2090!3d28.6139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzUwLjAiTiA3N8KwMTInMzIuNCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="180"
                style={{ border: 0, borderRadius: "24px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bakelpv Location"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl sm:rounded-4xl p-5 sm:p-8 md:p-10 shadow-sm h-fit">
            {submitted ? (
              <div className="text-center py-8 sm:py-12">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4 sm:mb-6">
                  <CheckCircle2 size={32} className="text-green-500" />
                </div>
                <h2 className="font-fredoka text-xl sm:text-2xl font-bold text-brand-brown mb-2 sm:mb-3">
                  Message Sent!
                </h2>
                <p className="text-brand-brown-light text-sm mb-4 sm:mb-6">
                  Thank you, {formData.name}! We&apos;ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="bg-brand-yellow text-brand-brown rounded-full px-6 sm:px-8 py-3 font-bold text-sm hover:brightness-110 transition"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h2 className="font-fredoka text-xl sm:text-2xl font-bold text-brand-brown mb-4 sm:mb-6">
                  Send us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="text-brand-brown font-semibold text-xs sm:text-sm mb-1.5 sm:mb-2 block">
                        Your Name
                      </label>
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
                      <label className="text-brand-brown font-semibold text-xs sm:text-sm mb-1.5 sm:mb-2 block">
                        Email Address
                      </label>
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

                  <div>
                    <label className="text-brand-brown font-semibold text-xs sm:text-sm mb-1.5 sm:mb-2 block">
                      Subject
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full border-2 ${errors.subject ? "border-red-400" : "border-card-beige"} rounded-xl px-4 py-3 text-brand-brown focus:outline-none focus:border-brand-yellow transition bg-white`}
                    >
                      <option value="">Select a subject</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Custom Order">Custom Cake / Order</option>
                      <option value="Catering">Catering Request</option>
                      <option value="Feedback">Feedback</option>
                      <option value="Partnership">Partnership / Collaboration</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
                  </div>

                  <div>
                    <label className="text-brand-brown font-semibold text-xs sm:text-sm mb-1.5 sm:mb-2 block">
                      Message
                    </label>
                    <textarea
                      name="message"
                      placeholder="Tell us what's on your mind..."
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className={`w-full border-2 ${errors.message ? "border-red-400" : "border-card-beige"} rounded-xl px-4 py-3 text-brand-brown placeholder:text-brand-brown/30 focus:outline-none focus:border-brand-yellow transition resize-none`}
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-brand-yellow text-brand-brown rounded-full py-3.5 sm:py-4 font-bold text-base sm:text-lg hover:brightness-110 transition shadow-lg flex items-center justify-center gap-2"
                  >
                    <Send size={18} /> Send Message
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
