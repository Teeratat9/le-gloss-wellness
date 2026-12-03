"use client";

import { useState, useEffect } from "react";
import { Menu, Phone, X } from "lucide-react";
import SloganTicker from "./SloganTicker";
import { asset } from "@/lib/config";

const navLinks = [
  { href: "#services", label: "บริการ" },
  { href: "#about", label: "เกี่ยวกับเรา" },
  { href: "#results", label: "ผลลัพธ์" },
  { href: "#latest", label: "อัปเดต" },
  { href: "#reviews", label: "รีวิว" },
  { href: "#contact", label: "ติดต่อ" },
];

export default function Navbar({
  showLatest = false,
  showResults = false,
}: {
  showLatest?: boolean;
  showResults?: boolean;
}) {
  const links = navLinks.filter(
    (link) => (showLatest || link.href !== "#latest") && (showResults || link.href !== "#results")
  );
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        isScrolled
          ? "bg-[rgba(253,248,240,0.95)] backdrop-blur-xl border-b border-[var(--border-light)] shadow-sm"
          : "bg-transparent"
      }`}
      style={{ padding: "0 4%" }}
    >
      <div className="max-w-[1300px] mx-auto">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo (full wordmark) */}
          <a href="#" className="flex items-center" aria-label="Le Gloss Wellness Clinic">
            <img
              src={asset("/logo.png")}
              alt="Le Gloss Wellness Clinic"
              className="w-auto"
              style={{ height: "3rem" }}
            />
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[0.85rem] font-normal text-[var(--brown-text)] hover:text-[var(--gold)] transition-colors relative pb-1"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[var(--gold)] transition-all duration-300 hover:w-full" />
              </a>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-6">
            <a
              href="tel:0982299782"
              className="text-[0.85rem] font-medium text-[var(--brown-text)] hover:text-[var(--gold)] transition-colors flex items-center gap-1"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <Phone className="w-4 h-4" strokeWidth={1.8} />
              098-2299-782
            </a>
            <a
              href="#contact"
              className="text-[0.8rem] font-medium text-[var(--warm-white)] bg-[var(--cta)] px-[1.5rem] py-[0.65rem] rounded-md cursor-pointer transition-all duration-300 hover:bg-[var(--cta-hover)] hover:-translate-y-px"
              style={{ fontFamily: "var(--font-body)" }}
            >
              นัดหมาย
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-0"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-[var(--brown-text)]" strokeWidth={1.8} />
            ) : (
              <Menu className="w-6 h-6 text-[var(--brown-text)]" strokeWidth={1.8} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[var(--warm-white)] border-t border-[var(--border-light)]">
          <div className="px-4 py-4 space-y-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block text-[var(--brown-text)] hover:text-[var(--gold)] font-medium py-2"
                style={{ fontFamily: "var(--font-body)" }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 space-y-2">
              <a
                href="tel:0982299782"
                className="flex items-center gap-2 text-[var(--brown-text)] py-2"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <Phone className="w-4 h-4" strokeWidth={1.8} />
                098-2299-782
              </a>
              <a
                href="#contact"
                className="block bg-[var(--cta)] text-white px-6 py-3 rounded-md font-medium text-center mt-4"
                style={{ fontFamily: "var(--font-body)" }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                นัดหมาย
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>

    {/* Slogan Ticker Bar */}
    <div className="fixed top-[72px] left-0 right-0 z-40">
      <SloganTicker />
    </div>
    </>
  );
}
