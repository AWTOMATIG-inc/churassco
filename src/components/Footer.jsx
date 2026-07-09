import churasscoLogo from "@/assets/logo/churassco-logo.png";
import Image from "next/image";
import { OrangeRectIcon } from "./SvgIcons";

export default function Footer() {
  return (
    <footer className="bg-[#100303] text-white pt-20 pb-10 border-t border-golden/20">
      <div className="container">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 pb-16">
          {/* Brand Philosophy Column */}
          <div className="flex flex-col space-y-6">
            <h4 className="font-monthoers text-xl md:text-2xl text-orange tracking-wider">CHURRASCO</h4>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Experience the visual performance and authentic heritage of Brazilian flame-grilled barbecue. Premium cuts carved tableside in a sophisticated, candlelit atmosphere.
            </p>
            <div className="flex gap-4 pt-2">
              <a
                className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-golden transition-colors duration-300 group"
                href="https://www.facebook.com/churrascobd"
                target="_blank"
                rel="noopener noreferrer"
              >
                <OrangeRectIcon className="size-2 opacity-60 group-hover:rotate-45 transition-transform duration-300" />
                <span>FACEBOOK</span>
              </a>
              <a
                className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-golden transition-colors duration-300 group"
                href="https://www.instagram.com/churrascobd"
                target="_blank"
                rel="noopener noreferrer"
              >
                <OrangeRectIcon className="size-2 opacity-60 group-hover:rotate-45 transition-transform duration-300" />
                <span>INSTAGRAM</span>
              </a>
            </div>
          </div>

          {/* Location & Contact Column */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-monthoers text-lg md:text-xl text-golden tracking-wider uppercase">Contact & Location</h4>
            <div className="text-sm text-gray-300 space-y-2">
              <p className="font-medium text-white">Churrasco Dhaka</p>
              <p className="text-gray-400">566/C Khilgaon Taltola, Dhaka 1219, Bangladesh</p>
              <p className="pt-2">
                <span className="text-orange mr-2">T:</span>
                <a href="tel:01855-557586" className="hover:text-golden transition-colors duration-300">01855-557586</a>
              </p>
              <p>
                <span className="text-orange mr-2">E:</span>
                <a href="mailto:churrascokhilgaon@gmail.com" className="hover:text-golden transition-colors duration-300 break-all">churrascokhilgaon@gmail.com</a>
              </p>
            </div>
          </div>

          {/* Opening Hours Column */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-monthoers text-lg md:text-xl text-golden tracking-wider uppercase">Opening Hours</h4>
            <div className="text-sm text-gray-300 space-y-2.5">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-400">Mon – Thu</span>
                <span>10:00 AM – 01:00 AM</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-400">Fri – Sun</span>
                <span>10:00 AM – 02:00 AM</span>
              </div>
              <p className="text-xs text-orange tracking-wide italic">Kitchen closes 30 minutes prior to closing.</p>
            </div>
          </div>
        </div>

        {/* Logo and Divider Line */}
        <div className="relative border-t border-golden/10 pt-10 pb-8 flex flex-col items-center">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#100303] px-6">
            <Image
              src={churasscoLogo}
              alt="Churrasco Brand Signature"
              width={200}
              height={54}
              className="h-8 opacity-95"
              style={{ width: "auto", height: "auto" }}
            />
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="flex flex-col lg:flex-row items-center justify-between pt-4 border-t border-white/5 text-[11px] text-gray-500 gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-orange font-semibold tracking-wider mr-1 text-[10px]">ORDER PARTNERS:</span>
            <span className="px-2 py-0.5 border border-white/10 rounded-sm hover:border-golden hover:text-white transition-colors duration-300 cursor-default">PATHAO</span>
            <span className="px-2 py-0.5 border border-white/10 rounded-sm hover:border-golden hover:text-white transition-colors duration-300 cursor-default">FOODPANDA</span>
            <span className="px-2 py-0.5 border border-white/10 rounded-sm hover:border-golden hover:text-white transition-colors duration-300 cursor-default">FOODIE</span>
          </div>

          <p className="text-center lg:text-right">
            &copy; {new Date().getFullYear()} Churrasco. All Rights Reserved. Powered by{" "}
            <a
              href="https://awtomatig.com/"
              className="hover:underline hover:text-orange transition-colors duration-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              AWTOMATIG
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
