import { motion } from 'framer-motion'
import { FiHeart, FiMail, FiPhone, FiMapPin, FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi'
import { Link } from 'react-router-dom'

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FiFacebook, href: '#', label: 'Facebook' },
    { icon: FiTwitter, href: '#', label: 'Twitter' },
    { icon: FiInstagram, href: '#', label: 'Instagram' },
  ]

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <FiHeart className="text-primary-600 text-2xl" />
              <span className="text-xl font-bold text-white">BloodConnect</span>
            </div>
            <p className="text-sm">
              Connecting donors with those in need. Save lives, donate blood.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-primary-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/donors" className="hover:text-primary-400 transition-colors">Find Donors</Link>
              </li>
              <li>
                <Link to="/requests" className="hover:text-primary-400 transition-colors">Blood Requests</Link>
              </li>
              <li>
                <Link to="/request-blood" className="hover:text-primary-400 transition-colors">Request Blood</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <FiMail className="mr-2" />
                <span>info@bloodconnect.org</span>
              </li>
              <li className="flex items-center">
                <FiPhone className="mr-2" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <FiMapPin className="mr-2" />
                <span>123 Health St, Medical City</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="bg-gray-800 p-3 rounded-full hover:bg-primary-600 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {currentYear} BloodConnect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
