import { MessageCircle, Mail, Gamepad2 } from "lucide-react";
import Image from "next/image";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Gaming Optimization",
  "FPS Boost Package",
  "Windows Optimization",
  "Input Delay Reduction",
  "Streaming Optimization",
  "PC Performance Audit",
  "Custom Package",
];

export default function Footer() {
  return (
    <footer className="relative border-t border-purple-500/10">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-purple-900/5 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="https://i.ibb.co/DftL4h88/content.png"
                alt="AimXis Services"
                width={48}
                height={48}
                className="rounded-xl shrink-0"
              />
              <span className="font-heading text-lg font-bold text-white">
                AimXis
                <span className="text-purple-400"> Services</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Premium gaming optimization services designed for competitive
              gamers who demand the best performance from their systems.
            </p>
            <div className="flex gap-3">
              <a
                href="https://discord.gg/qGFmn2FRZ"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:bg-white/10 transition-all text-gray-400 hover:text-purple-400"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white mb-4">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://discord.gg/qGFmn2FRZ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-purple-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Discord Community
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@aimxis.com"
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-purple-400 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  support@aimxis.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Gamepad2 className="w-4 h-4" />
                Response: &lt; 2 hours
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-purple-500/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} AimXis Services. All rights
              reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-sm text-gray-500 hover:text-purple-400 transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-sm text-gray-500 hover:text-purple-400 transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
