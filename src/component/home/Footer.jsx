'use client';
import { motion } from 'framer-motion';
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';
import { useTheme } from '..//Contexts/ThemeContext';

export default function Footer({ onNavigate }) {
  const { theme } = useTheme();
  const isDark = theme === 'light';

  const socialIcons = [
    { icon: Facebook, name: 'Facebook', url: '#' },
    { icon: Instagram, name: 'Instagram', url: '#' },
    { icon: Twitter, name: 'Twitter', url: '#' },
    { icon: Youtube, name: 'Youtube', url: '#' },
  ];

  const aboutLinks = [
    { name: 'About Us', section: 'about' },
    { name: 'Products', section: 'products' },
    { name: 'Technologies', section: 'technology' },
    { name: 'Careers', section: null },
    { name: 'Blog', section: 'blog' },
    { name: 'Privacy Policy', section: null },
    { name: 'Terms & Conditions', section: null },
  ];

  const quickLinks = [
    'BDL - Zirconia',
    'BDL - Implant Prosthesis',
    'DMLS',
    'Removable Prosthesis',
    '3D Printing',
    'Precision Attachments',
  ];

  const contactDetails = [
    { icon: MapPin, text: 'Office #15/325, Address' },
    { icon: Phone, text: '+91 - 99*********' },
    { icon: Mail, text: 'Baladentallabs@gmail.com' },
  ];

  return (
    <footer
      className={`pt-12 transition-colors duration-700 ${
        isDark
          ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-200'
          : 'bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100 text-gray-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* --- Top Section --- */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Logo & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-sky-400 to-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">BDL</span>
              </div>
              <span
                className={`text-xl font-bold ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}
              >
                Bala Dental Labs
              </span>
            </div>

            <p
              className={`text-sm mb-4 ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              Premier dental lab with 20+ years of expertise, delivering
              high-quality, innovative dental restorations.
            </p>

            <div className="flex space-x-4 mt-3">
              {socialIcons.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={idx}
                    href={social.url}
                    aria-label={social.name}
                    whileHover={{ scale: 1.2, color: '#0ea5e9' }}
                    whileTap={{ scale: 0.9 }}
                    className="cursor-pointer transition-colors duration-300"
                    title={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* About Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3
              className={`text-lg font-semibold mb-4 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
            >
              ABOUT
            </h3>
            <ul
              className={`space-y-2 text-sm ${
                isDark ? 'text-gray-400' : 'text-gray-700'
              }`}
            >
              {aboutLinks.map((link, idx) => (
                <motion.li
                  key={idx}
                  whileHover={{ x: 5, color: '#0ea5e9' }}
                  className="cursor-pointer transition-all duration-300"
                  onClick={() => link.section && onNavigate(link.section)}
                >
                  {link.name}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <h3
              className={`text-lg font-semibold mb-4 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
            >
              QUICK LINKS
            </h3>
            <ul
              className={`space-y-2 text-sm ${
                isDark ? 'text-gray-400' : 'text-gray-700'
              }`}
            >
              {quickLinks.map((link, idx) => (
                <motion.li
                  key={idx}
                  whileHover={{ x: 5, color: '#0ea5e9' }}
                  className="cursor-pointer transition-all duration-300"
                >
                  {link}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h3
              className={`text-lg font-semibold mb-4 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
            >
              REACH US
            </h3>
            <ul
              className={`space-y-3 text-sm ${
                isDark ? 'text-gray-400' : 'text-gray-700'
              }`}
            >
              {contactDetails.map((contact, idx) => {
                const Icon = contact.icon;
                return (
                  <motion.li
                    key={idx}
                    whileHover={{ x: 5, color: '#0ea5e9' }}
                    className="flex items-center space-x-2 cursor-pointer transition-all duration-300"
                  >
                    <Icon className="w-5 h-5 flex-shrink-0 text-sky-500 mt-0.5" />
                    <span className="break-all">{contact.text}</span>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        </div>

        {/* --- Footer Bottom --- */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className={`border-t pt-8 text-center text-sm ${
            isDark
              ? 'border-gray-700 text-gray-500'
              : 'border-gray-400 text-gray-600'
          }`}
        >
          <p>&copy; 2025 Bala Dental Labs. All rights reserved.</p>

          {/* 💡 Developed by Prasanth Section */}
          <motion.div
            className="mt-4 text-base font-semibold"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <motion.span
              whileHover={{
                scale: 1.05,
                textShadow: '0px 0px 10px rgba(56,189,248,0.8)',
              }}
              className="inline-block bg-gradient-to-r from-sky-400 via-blue-500 to-purple-500 bg-clip-text text-transparent relative group"
            >
              Developed by{' '}
              <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-600">
                Prasanth BSc IT
              </span>
              <span className="block h-[2px] w-0 bg-gradient-to-r from-sky-400 via-blue-500 to-purple-600 transition-all duration-500 group-hover:w-full mt-1 mx-auto"></span>
            </motion.span>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}
