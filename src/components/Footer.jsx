import churasscoLogo from "@/assets/logo/churassco-logo.png";
import Image from "next/image";
import { OrangeRectIcon } from "./SvgIcons";
import { FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaFacebook , FaInstagram  } from "react-icons/fa";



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
                className="flex items-center gap-1.5 text-xl text-gray-400 hover:text-golden transition-colors duration-300 group"
                href="https://www.facebook.com/churrascobd"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebook className="text-golden hover:text-orange" />  
              </a>
              <a
                className="flex items-center gap-1.5 text-xl text-gray-400 hover:text-orange transition-colors duration-300 group"
                href="https://www.instagram.com/churrascobd"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram className="text-golden hover:text-orange" />
              </a>
            </div>
          </div>

          {/* Location & Contact Column */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-monthoers text-lg md:text-xl text-golden tracking-wider uppercase">Contact & Location</h4>
            <div className="text-sm text-gray-300 space-y-2">
              <p className="font-medium text-white">Churrasco Dhaka</p>
              <p className="text-gray-400">566/C Khilgaon Taltola, Dhaka 1219, Bangladesh</p>
              <div className="flex gap-2 items-center">
                <FaPhone className="text-golden text-lg" />
                <a href="tel:01855-557586" className="hover:text-golden transition-colors duration-300">01855-557586</a>
              </div>
              <div className="flex gap-2 items-center">
                <MdEmail className="text-golden text-lg" />
                <a href="mailto:churrascokhilgaon@gmail.com" className="hover:text-golden transition-colors duration-300 break-all">churrascokhilgaon@gmail.com</a>
              </div>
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
        <div className="flex flex-col lg:flex-row items-center justify-center pt-4 text-[12px] text-golden gap-4">

          <p className="text-center lg:text-right">
            &copy; {new Date().getFullYear()} Churrasco. All Rights Reserved. Powered by{" "}
            <a
              href="https://awtomatig.com/"
              className="transition-colors duration-300 text-[#02D5E7] hover:text-[#02D5E7]/80"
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
