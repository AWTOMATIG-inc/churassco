"use client";

import { motion } from "framer-motion";

export default function ContactInfo() {
  const infoCards = [
    {
      id: "phone",
      title: "Call Our Concierge",
      value: "01855-557586",
      subtext: "For reservation queries or quick support",
      actionLabel: "Call Now",
      href: "tel:01855-557586",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6 text-orange">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.824-1.802-5.183-4.162-6.985-6.985l1.293-.97c.362-.271.528-.733.417-1.173L6.763 3.22a1.062 1.062 0 0 0-1.09-1.097H4.5a2.25 2.25 0 0 0-2.25 2.25v1.372Z" />
        </svg>
      )
    },
    {
      id: "email",
      title: "Email Inquiries",
      value: "churrascokhilgaon@gmail.com",
      subtext: "General queries, partnerships & corporate bookings",
      actionLabel: "Email Us",
      href: "mailto:churrascokhilgaon@gmail.com",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6 text-orange">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
        </svg>
      )
    },
    {
      id: "hours",
      title: "Dining Hours",
      value: "Mon – Thu: 10 AM – 1 AM",
      subtext: "Fri – Sun: 10 AM – 2 AM",
      actionLabel: "View Full Schedule",
      href: "#opening-hours",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6 text-orange">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
      )
    }
  ];

  const handleScrollToHours = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section className="py-20 bg-[#100303]">
      <div className="container">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-golden uppercase tracking-[0.3em] text-xs font-semibold block mb-4">
            Direct Contact
          </span>
          <h2 className="font-monthoers text-3xl sm:text-4xl md:text-5xl text-white tracking-wider uppercase">
            REACH OUT TO US
          </h2>
          <div className="w-12 h-[1.5px] bg-golden/50 mx-auto my-5"></div>
          <p className="text-gray-400 text-sm leading-relaxed font-light">
            We are dedicated to providing an unparalleled dining experience. Connect with our reservations team or concierge desk directly.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {infoCards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="luxury-glass p-8 rounded-2xl flex flex-col justify-between border border-golden/10 hover:border-golden/50 transition-all duration-500 group shadow-lg"
            >
              <div>
                {/* Icon & Title */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-black/40 rounded-xl border border-golden/20 group-hover:border-orange/40 transition-colors duration-300">
                    {card.icon}
                  </div>
                  <h3 className="font-helvetica font-semibold text-sm uppercase tracking-wider text-golden group-hover:text-white transition-colors duration-300">
                    {card.title}
                  </h3>
                </div>

                {/* Main Content */}
                <p className="font-monthoers text-xl sm:text-2xl text-white tracking-wide leading-tight mb-2 break-all">
                  {card.value}
                </p>
                <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed mb-8">
                  {card.subtext}
                </p>
              </div>

              {/* Action Button */}
              <div>
                <a
                  href={card.href}
                  onClick={(e) => card.href.startsWith("#") && handleScrollToHours(e, card.href)}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-orange group-hover:text-golden font-semibold transition-colors duration-300"
                >
                  {card.actionLabel}
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
