"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { pushToDataLayer } from "@/lib/gtm";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    // Mock API submission delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Submit event tracking
    pushToDataLayer({
      event: "contact_form_submit",
      contact_name: formData.name,
      contact_email: formData.email,
      contact_subject: formData.subject,
    });

    setLoading(false);
    setSuccess(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    });
  };

  return (
    <section className="py-20 bg-[#100303] relative overflow-hidden">
      {/* Background ambient gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-golden/5 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="container relative z-10 max-w-4xl">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold block mb-4">
            Concierge Inquiry
          </span>
          <h2 className="font-monthoers text-3xl sm:text-4xl md:text-5xl text-orange tracking-wider uppercase">
            SEND US A MESSAGE
          </h2>
          <div className="w-12 h-[1.5px] bg-golden/50 mx-auto my-5"></div>
          <p className="text-gray-400 text-sm leading-relaxed font-light">
            Have a special event coming up, a private dining inquiry, or suggestions? Submit your request below, and our maître d' will respond within 24 hours.
          </p>
        </div>

        {/* Form Postcard Wrapper */}
        <div className="bg-[#1a0505]/60 border border-golden/25 rounded-3xl p-8 sm:p-12 lg:p-16 shadow-luxury backdrop-blur-md">
          <AnimatePresence mode="wait">
            {!success ? (
              <motion.form
                key="contact-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
                noValidate
              >
                {/* Inputs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="name" className="text-golden text-[11px] uppercase tracking-[0.2em] font-semibold">
                      Full Name <span className="text-orange">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Gabriel Silva"
                      className={`w-full bg-black/40 border rounded-xl py-3.5 px-4 text-white text-sm focus-outline-premium placeholder:text-white/20 ${
                        errors.name ? "border-red-500/60 focus:border-red-500" : "border-golden/20"
                      }`}
                    />
                    {errors.name && <span className="text-red-400 text-xs mt-1 font-light">{errors.name}</span>}
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="email" className="text-golden text-[11px] uppercase tracking-[0.2em] font-semibold">
                      Email Address <span className="text-orange">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. gabriel@example.com"
                      className={`w-full bg-black/40 border rounded-xl py-3.5 px-4 text-white text-sm focus-outline-premium placeholder:text-white/20 ${
                        errors.email ? "border-red-500/60 focus:border-red-500" : "border-golden/20"
                      }`}
                    />
                    {errors.email && <span className="text-red-400 text-xs mt-1 font-light">{errors.email}</span>}
                  </div>

                  {/* Phone field */}
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="phone" className="text-golden text-[11px] uppercase tracking-[0.2em] font-semibold">
                      Phone Number <span className="text-white/30">(Optional)</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 01855-557586"
                      className="w-full bg-black/40 border border-golden/20 rounded-xl py-3.5 px-4 text-white text-sm focus-outline-premium placeholder:text-white/20"
                    />
                  </div>

                  {/* Subject field */}
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="subject" className="text-golden text-[11px] uppercase tracking-[0.2em] font-semibold">
                      Subject <span className="text-orange">*</span>
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Corporate Event Booking"
                      className={`w-full bg-black/40 border rounded-xl py-3.5 px-4 text-white text-sm focus-outline-premium placeholder:text-white/20 ${
                        errors.subject ? "border-red-500/60 focus:border-red-500" : "border-golden/20"
                      }`}
                    />
                    {errors.subject && <span className="text-red-400 text-xs mt-1 font-light">{errors.subject}</span>}
                  </div>
                </div>

                {/* Message field */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="message" className="text-golden text-[11px] uppercase tracking-[0.2em] font-semibold">
                    Message <span className="text-orange">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Provide details about your query..."
                    className={`w-full bg-black/40 border rounded-xl py-3.5 px-4 text-white text-sm focus-outline-premium placeholder:text-white/20 resize-none ${
                      errors.message ? "border-red-500/60 focus:border-red-500" : "border-golden/20"
                    }`}
                  ></textarea>
                  {errors.message && <span className="text-red-400 text-xs mt-1 font-light">{errors.message}</span>}
                </div>

                {/* Submit Action */}
                <div className="flex justify-center pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto border-2 border-orange hover:bg-orange hover:text-black disabled:border-orange/50 disabled:hover:bg-transparent disabled:text-orange/50 transition-all duration-300 py-4 px-12 text-xs uppercase tracking-widest font-bold rounded-lg cursor-pointer flex items-center justify-center gap-2 hover:shadow-glow min-w-[200px]"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Dispatching...</span>
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success-message"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center py-10 flex flex-col items-center justify-center"
              >
                <div className="w-16 h-16 bg-green-500/10 border border-green-500/40 rounded-full flex items-center justify-center mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="size-8 text-green-500">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                </div>
                
                <span className="text-golden text-xs uppercase tracking-[0.3em] font-semibold block mb-2">
                  Dispatch Successful
                </span>
                
                <h3 className="font-monthoers text-3xl text-white tracking-wider uppercase mb-4">
                  MESSAGE RECEIVED
                </h3>

                <p className="text-gray-300 text-sm font-light leading-relaxed max-w-md mx-auto mb-8">
                  Thank you for reaching out. A confirmation email has been sent. Our team will review your query and contact you as soon as possible.
                </p>

                <button
                  onClick={() => setSuccess(false)}
                  className="luxury-border-golden bg-black/40 px-8 py-3 text-xs uppercase tracking-widest text-golden font-bold rounded-lg hover:shadow-glow transition-all duration-300 cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
