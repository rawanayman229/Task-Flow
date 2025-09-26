import React from "react";
import {
FaFacebookF,
FaTwitter,
FaLinkedinIn,
FaGithub,
FaTasks,
} from "react-icons/fa";
import AnimatedSection from "./AnimatedSection";

const Footer = () => {
return (
    <AnimatedSection>
    <footer className="bg-gray-900 text-gray-300 py-8">
    <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 items-start gap-8">
        {/* Logo */}
        <a
        href="/"
        className="flex items-center gap-2 font-bold text-2xl text-white">
        <FaTasks />
        <p>TaskFlow</p>
        </a>

        {/* Quick Links */}
        <div>
        <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
        <ul className="space-y-2">
            <li>
            <a
                href="#pricing"
                className="hover:text-blue-700 transition-colors">
                Pricing
            </a>
            </li>
            <li>
            <a href="#about" className="hover:text-blue-700 transition-colors">
                About
            </a>
            </li>
            <li>
            <a href="#privacy" className="hover:text-blue-700 transition-colors">
                Privacy Policy
            </a>
            </li>
        </ul>
        </div>

        {/* Contact Info */}
        <div>
        <h3 className="text-lg font-semibold text-white mb-3">Contact Us</h3>
        <ul className="space-y-2">
            <li>
            <a
                href="mailto:support@taskflow.com"
                className="hover:text-blue-700 transition-colors">
                support@taskflow.com
            </a>
            </li>
            <li>
            <a
                href="#"
                className="hover:text-blue-700 transition-colors">
                +1 (234) 567-890
            </a>
            </li>
        </ul>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 md:justify-end">
        <a
            href="https://facebook.com"
            target="_blank"
            aria-label="Facebook"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 hover:bg-blue-700 transition-colors">
            <FaFacebookF className="text-white" />
        </a>
        <a
            href="https://twitter.com"
            target="_blank"
            aria-label="Twitter"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 hover:bg-blue-700 transition-colors">
            <FaTwitter className="text-white" />
        </a>
        <a
            href="https://linkedin.com"
            target="_blank"
            aria-label="LinkedIn"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 hover:bg-blue-700 transition-colors">
            <FaLinkedinIn className="text-white" />
        </a>
        <a
            href="https://github.com"
            target="_blank"
            aria-label="GitHub"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 hover:bg-blue-700 transition-colors">
            <FaGithub className="text-white" />
        </a>
        </div>
    </div>

      {/* Bottom Line */}
    <div className="mt-8 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} TaskFlow. All rights reserved.
    </div>
    </footer>
    </AnimatedSection>
);
};

export default Footer;
