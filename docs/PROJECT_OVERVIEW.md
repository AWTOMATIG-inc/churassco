# Project Overview - Churrasco Restaurant Website

## 🎯 Project Purpose
The Churrasco Restaurant website is a high-fidelity marketing and concierge reservation application. It is designed to capture the luxury, elegance, and sensory performance of authentic Brazilian tableside-carved Rodízio dining and translate it into a premium digital experience for guests in Dhaka.

Unlike template-like dining websites, this application serves as a brand touchpoint, easing the reservation flow, educating guests on the tableside service ritual, and providing location directions.

---

## 💼 Business Goals
- **Maximize Bookings**: Provide a friction-free booking request wizard directly on the site, allowing users to request party sizes, dates, and times.
- **Showcase Culinary Offerings**: Display catalogued menus divided by category (Beverages, Bread & Desserts, Fish & Platters, Noodles & Pasta, Salad & Kebabs) and chef recommendations in a responsive design.
- **Drive Foot Traffic**: Help guests find branch locations, view business hours, and open directions instantly.
- **Brand Storytelling**: Build trust through testimonials, chef credentials, core values, awards, and historical milestones.
- **Data-Driven Insights**: Capture user interactions (bookings, contact forms, navigation) using Google Tag Manager to optimize conversion rates.

---

## ⚙️ Core Functionality & User Journeys

### 1. Dining Table Reservations
- Users navigate to `/book-table` or click "Book a Table" CTAs.
- They choose guest counts (with custom counts supported), select calendar dates (using an inline date picker), choose dining slots, and submit the request.
- Submissions dispatch analytics tracking to the tag manager.

### 2. Branch Showcase & Location Guide
- Users navigate to `/contact` to locate branches.
- The page hosts a dynamic selector card grid (Khilgaon and Gulshan).
- Clicking any card dynamically updates the grayscale, double-bordered embedded Google Map to focus on the selected coordinates, with clear "Get Directions" links opening google maps application.

### 3. Concierge Inquiry Submission
- Users submit general inquiries, partnerships, or corporate events queries via a validated contact form.
- The form handles client-side input validations, loading states, and successfully updates to a complete verification confirmation.

### 4. Interactive Menus
- Users browse menu categories, pagination cards, and chef recommendations with pricing, descriptions, and premium food previews.

---

## 📱 Supported Platforms
- **Browsers**: Optimized for all modern evergreen browsers (Chrome, Safari, Firefox, Edge).
- **Devices**: Fully responsive, mobile-first design, adapting smoothly from small mobile phone sizes up to ultra-wide 4K screens.

---

## 🚦 Current Development Status
- **Type**: Production-Ready Frontend application.
- **Server Integration**: Uses static page pre-generation. Form states simulate delays locally and push parameters directly to browser tag managers.
- **Hosting Model**: Designed to be hosted on serverless platforms (Vercel, Netlify) or standard Node servers (`server.js`).
