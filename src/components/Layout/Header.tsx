import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { FiMenu, FiX, FiUser, FiLogOut, FiHeart } from 'react-icons/fi'
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { AnimatedButton } from '../Common/AnimatedButton'
import { slideDown } from '../../animations/variants'

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Find Donors', path: '/donors' },
    { name: 'Blood Requests', path: '/requests' },
    { name: 'Request Blood', path: '/request-blood' },
  ]

  return (
    <motion.header
      className="bg-white shadow-md sticky top-0 z-40"
      variants={slideDown}
      initial="hidden"
      animate="visible"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <FiHeart className="text-primary-600 text-3xl" />
            <span className="text-2xl font-bold text-gray-900">BloodConnect</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-gray-600 hover:text-primary-600 transition-colors font-medium"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                <Link to="/dashboard">
                  <AnimatedButton variant="outline">
                    <FiUser className="inline mr-2" />
                    Dashboard
                  </AnimatedButton>
                </Link>
                <AnimatedButton variant="primary" onClick={handleSignOut}>
                  <FiLogOut className="inline mr-2" />
                  Sign Out
                </AnimatedButton>
              </>
            ) : (
              <>
                <Link to="/login">
                  <AnimatedButton variant="outline">Sign In</AnimatedButton>
                </Link>
                <Link to="/register">
                  <AnimatedButton variant="primary">Register</AnimatedButton>
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden text-gray-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <motion.div
            className="md:hidden py-4 border-t"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-gray-600 hover:text-primary-600 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              {user ? (
                <>
                  <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                    <AnimatedButton variant="outline" fullWidth>
                      <FiUser className="inline mr-2" />
                      Dashboard
                    </AnimatedButton>
                  </Link>
                  <AnimatedButton variant="primary" fullWidth onClick={handleSignOut}>
                    <FiLogOut className="inline mr-2" />
                    Sign Out
                  </AnimatedButton>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                    <AnimatedButton variant="outline" fullWidth>Sign In</AnimatedButton>
                  </Link>
                  <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
                    <AnimatedButton variant="primary" fullWidth>Register</AnimatedButton>
                  </Link>
                </>
              )}
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  )
}
