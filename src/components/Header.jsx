"use client";
import churasscoLogo from "@/assets/logo/churassco-logo.png";
import spoonLogo from "@/assets/logo/spoon.png";
import { HeaderLinks, HeaderLinksMobile } from "@/constants/header_data";
import { UseHeader } from "@/context/HeaderContextProvider";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import ButtonWithBorder from "./ButtonWithBorder";
import {
  DownArrowIcon,
  LeftArrowIcon,
  MenuIcon,
  MenuRectIcon,
} from "./SvgIcons";

export default function Header() {
  const [activeDropdownId, setActiveDropdownId] = useState(null);
  const [activeDropdownIdMobile, setActiveDropdownIdMobile] = useState(null);
  const [isMenuShown, setIsMenuShown] = useState(false);
  const { isShowHeader } = UseHeader();
  const [scrolled, setScrolled] = useState(false);

  const handleToggle = (id) => {
    setActiveDropdownId((prev) => (prev === id ? null : id));
  };

  const handleToggleMobile = (id) => {
    setActiveDropdownIdMobile((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      const headerElement = document.querySelector("header");
      if (headerElement && !headerElement.contains(e.target)) {
        setActiveDropdownId(null);
      }
    };

    if (activeDropdownId !== null) {
      document.addEventListener("click", handleOutsideClick);
    }
    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, [activeDropdownId]);

  if (!isShowHeader) return null;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
        scrolled
          ? "bg-[#1a0505]/95 backdrop-blur-md border-b border-golden/20 h-20 shadow-lg"
          : "bg-gradient-to-b from-black/80 to-transparent h-24"
      }`}
    >
      <div className="container h-full flex items-center justify-between relative px-6 md:px-12">
        {/* Logo Section */}
        <Link href="/" className="flex-shrink-0 transition-transform duration-500 hover:scale-105">
          <Image
            src={churasscoLogo}
            alt="Churrasco Logo"
            width={240}
            height={64}
            className={`transition-all duration-500 ${
              scrolled ? "h-10 md:h-12" : "h-12 md:h-16"
            }`}
            style={{ width: "auto", height: "auto" }}
            priority
          />
        </Link>

        {/* Desktop Links (Center-aligned) */}
        <nav className="hidden lg:flex items-center space-x-8">
          <ul className="flex items-center space-x-6">
            {HeaderLinks.map((link) => (
              <li key={link.id} className="relative group py-2">
                <div className="flex items-center gap-1.5 uppercase text-xs md:text-sm font-medium tracking-widest text-white/90 hover:text-golden transition-colors duration-300">
                  <MenuRectIcon className="size-3 opacity-60 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-300" />
                  
                  {link?.dropdownItems?.length > 0 ? (
                    <button
                      onClick={() => handleToggle(link.id)}
                      className="cursor-pointer uppercase relative pb-1"
                    >
                      {link.name}
                      <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-golden group-hover:w-full transition-all duration-300"></span>
                    </button>
                  ) : (
                    <Link
                      onClick={() => setActiveDropdownId(null)}
                      className="relative pb-1"
                      href={link.href}
                    >
                      {link.name}
                      <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-golden group-hover:w-full transition-all duration-300"></span>
                    </Link>
                  )}
                </div>

                {/* Dropdown Menu (Luxury Glassmorphism Card) */}
                {activeDropdownId === link.id && link?.dropdownItems?.length > 0 && (
                  <ul className="absolute top-12 left-1/2 -translate-x-1/2 flex gap-6 bg-black/95 backdrop-blur-lg border border-golden/30 p-6 rounded-xl shadow-2xl z-50 animate-in fade-in slide-in-from-top-3 duration-300 w-max">
                    {link.dropdownItems.map((item) => (
                      <li key={item.id} className="transition-all duration-300 hover:scale-105">
                        <Link
                          onClick={() => setActiveDropdownId(null)}
                          className="flex flex-col items-center text-center hover:text-golden text-xs uppercase tracking-wider font-semibold"
                          href={item.href}
                        >
                          <div className="relative overflow-hidden rounded-full border-2 border-golden/40 hover:border-golden transition-colors duration-300 p-0.5 mb-3">
                            <Image
                              src={item.image}
                              alt={item.name}
                              width={120}
                              height={120}
                              className="w-[80px] h-[80px] md:w-[100px] md:h-[100px] object-cover rounded-full"
                            />
                          </div>
                          <span className="text-white/90 group-hover:text-golden">{item.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden lg:block">
          <ButtonWithBorder
            name="Book a table"
            link={true}
            href="/book-table"
            className="!py-2 !px-6 text-xs uppercase font-bold tracking-wider"
            parentClass="hover:shadow-glow transition-all duration-300"
          />
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="cursor-pointer lg:hidden p-2 text-white hover:text-golden transition-colors duration-300"
          onClick={() => setIsMenuShown((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <MenuIcon className="size-8" />
        </button>

        {/* Mobile Slide-out Menu Overlay */}
        <div
          className={`fixed inset-0 top-0 left-0 w-full h-screen bg-black/95 backdrop-blur-xl z-40 flex flex-col justify-center px-8 transition-all duration-500 lg:hidden ${
            isMenuShown
              ? "opacity-100 translate-x-0"
              : "opacity-0 translate-x-full pointer-events-none"
          }`}
        >
          {/* Close button inside mobile menu */}
          <button
            onClick={() => setIsMenuShown(false)}
            className="absolute top-6 right-6 text-white text-3xl font-light hover:text-golden transition-colors duration-300"
            aria-label="Close menu"
          >
            &times;
          </button>

          {/* Navigation Links inside Mobile Menu */}
          <ul className="space-y-6 text-center max-w-md mx-auto w-full">
            {HeaderLinksMobile.map((link) => (
              <li key={link.id} className="border-b border-white/10 pb-4">
                <div className="flex items-center justify-between uppercase font-bernier text-2xl tracking-widest text-white hover:text-golden transition-colors duration-300">
                  <div
                    className={
                      link?.dropdownItems?.length > 0 ? "visible opacity-70" : "invisible"
                    }
                  >
                    {activeDropdownIdMobile === link.id ? (
                      <DownArrowIcon className="size-5" />
                    ) : (
                      <LeftArrowIcon className="size-5" />
                    )}
                  </div>

                  {link?.dropdownItems?.length > 0 ? (
                    <button
                      onClick={() => handleToggleMobile(link.id)}
                      className="cursor-pointer uppercase focus:text-golden"
                    >
                      {link.name}
                    </button>
                  ) : (
                    <Link
                      onClick={() => setIsMenuShown(false)}
                      href={link.href}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
                
                {/* Mobile Dropdown Items */}
                {activeDropdownIdMobile === link.id && link?.dropdownItems?.length > 0 && (
                  <ul className="mt-4 space-y-3 bg-white/5 py-3 rounded-lg border border-white/5 text-right pr-4">
                    {link.dropdownItems.map((item) => (
                      <li key={item.id}>
                        <Link
                          onClick={() => {
                            setIsMenuShown(false);
                            setActiveDropdownIdMobile(null);
                          }}
                          href={item.href}
                          className="block text-gray-300 text-lg hover:text-golden py-1 transition-colors duration-300"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            
            {/* Mobile Booking CTA button */}
            <li className="pt-6">
              <ButtonWithBorder
                name="Book a table"
                link={true}
                href="/book-table"
                onClick={() => setIsMenuShown(false)}
                className="w-full text-center py-3 text-sm"
                parentClass="w-full block"
              />
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
