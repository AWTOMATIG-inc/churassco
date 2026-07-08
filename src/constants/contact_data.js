export const Branches = [
  {
    id: "khilgaon",
    name: "Khilgaon (Flagship)",
    tagline: "The Hearth of the Hearth",
    address: "566/C Khilgaon Taltola, Dhaka 1219, Bangladesh",
    phone: "01855-557586",
    email: "churrascokhilgaon@gmail.com",
    hours: [
      { days: "Monday – Thursday", time: "10:00 AM – 01:00 AM" },
      { days: "Friday – Sunday", time: "10:00 AM – 02:00 AM" }
    ],
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2582.288264695983!2d90.42268436949385!3d23.750692520605444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b9001a1cefef%3A0x7eeb50d0082618e2!2sChurrasco!5e0!3m2!1sen!2sbd!4v1758627955465!5m2!1sen!2sbd",
    mapDirectionUrl: "https://maps.app.goo.gl/wK7nruuR4a2rZg4y7",
    image: "/images/churassco-location.webp",
    isComingSoon: false
  },
  {
    id: "gulshan",
    name: "Gulshan (Signature Atelier)",
    tagline: "Private Dining & Exclusivity",
    address: "Plot 12, Road 45, Gulshan 2, Dhaka 1212, Bangladesh",
    phone: "01855-557587",
    email: "gulshan@churrascobd.com",
    hours: [
      { days: "Tuesday – Sunday", time: "12:00 PM – 11:30 PM" },
      { days: "Monday", time: "Closed for Private Events" }
    ],
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.1558237930815!2d90.41249767630132!3d23.77747997865249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7a0f70deb73%3A0x30c30a2a3e0f7f32!2sGulshan%202%2C%20Dhaka%201212!5e0!3m2!1sen!2sbd!4v1719280000000!5m2!1sen!2sbd",
    mapDirectionUrl: "https://maps.google.com",
    image: "/images/churassco-location.webp", // Reuse location picture for brand consistency
    isComingSoon: true
  }
];

export const ContactFAQs = [
  {
    id: 1,
    question: "Do I need a reservation to dine at Churrasco?",
    answer: "While we warmly welcome walk-ins, reservations are highly recommended, particularly for our signature table-side rodizio dining on weekends, to secure your preferred dining time."
  },
  {
    id: 2,
    question: "What is the rodizio dining style and how does it work?",
    answer: "Rodizio is a traditional Brazilian service style. Our passadores (meat carvers) move from table to table with large skewers of flame-grilled meats, carving them directly onto your plate. You control the pace with a two-sided card at your table (green means 'keep it coming', and red means 'take a break')."
  },
  {
    id: 3,
    question: "Is valet parking available at the branches?",
    answer: "Yes, we provide secure, complimentary valet parking services for all dining guests at our Khilgaon flagship location and our upcoming Gulshan signature atelier."
  },
  {
    id: 4,
    question: "Do you accommodate private events or large group celebrations?",
    answer: "Absolutely. We offer customized group packages and private room bookings. Please submit an inquiry using our contact form, or email our event planning concierge at events@churrascobd.com."
  }
];
