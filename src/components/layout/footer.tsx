"use client";

import { Star, Heart } from "lucide-react";
import { Container } from "@/components/ui/container";
import { restaurantInfo } from "@/data/restaurant";

function SocialIcon({ name, size = 20 }: { name: string; size?: number }) {
  switch (name) {
    case "instagram":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "facebook":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "twitter":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4l11.733 16h4.267l-11.733 -16h-4.267z" />
          <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
        </svg>
      );
    default:
      return <Star size={size} />;
  }
}

const iconMap: Record<string, React.ReactNode> = {
  instagram: <SocialIcon name="instagram" />,
  facebook: <SocialIcon name="facebook" />,
  twitter: <SocialIcon name="twitter" />,
  star: <Star size={20} />,
};

const footerLinks = [
  {
    title: "Restaurant",
    links: [
      { label: "About Us", href: "#about" },
      { label: "Our Menu", href: "#menu" },
      { label: "Gallery", href: "#gallery" },
      { label: "Private Dining", href: "#contact" },
    ],
  },
  {
    title: "Information",
    links: [
      { label: "Reservations", href: "#contact" },
      { label: "Gift Cards", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "Accessibility", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-400 pt-20 pb-8">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">
              {restaurantInfo.name}
            </h3>
            <p className="text-gray-400 mb-6 max-w-sm leading-relaxed">
              {restaurantInfo.description}
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {restaurantInfo.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-800 hover:bg-amber-600 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300"
                  aria-label={`Follow us on ${social.platform}`}
                >
                  {iconMap[social.icon] || <Star size={20} />}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((column) => (
            <div key={column.title}>
              <h4 className="text-white font-semibold mb-4">{column.title}</h4>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-amber-400 transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-800 pt-10 mb-10">
          <div className="max-w-md mx-auto text-center">
            <h4 className="text-white font-semibold mb-2">Stay Updated</h4>
            <p className="text-sm text-gray-400 mb-4">
              Subscribe for exclusive offers, seasonal menus, and events.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 rounded-full bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-sm"
                aria-label="Email for newsletter"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-full bg-amber-600 hover:bg-amber-700 text-white font-medium text-sm transition-colors cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} {restaurantInfo.name}. All rights
            reserved.
          </p>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            Made with <Heart size={14} className="text-red-500 fill-red-500" /> by{" "}
            <a
              href="#"
              className="text-amber-400 hover:text-amber-300 transition-colors"
            >
              Atlas UI
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
