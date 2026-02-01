import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiHeart, FiDroplet, FiUsers, FiCheckCircle, FiArrowRight } from 'react-icons/fi'
import { AnimatedButton } from '../components/Common/AnimatedButton'
import { AnimatedCard } from '../components/Common/AnimatedCard'
import { fadeIn, slideUp, staggerContainer } from '../animations/variants'
import { useEffect, useState } from 'react'

export const Home = () => {
  const [stats, setStats] = useState({
    donors: 0,
    donations: 0,
    lives: 0,
  })

  useEffect(() => {
    const targetStats = { donors: 5420, donations: 8750, lives: 12300 }
    const duration = 2000
    const steps = 60
    const increment = {
      donors: targetStats.donors / steps,
      donations: targetStats.donations / steps,
      lives: targetStats.lives / steps,
    }

    let currentStep = 0
    const interval = setInterval(() => {
      currentStep++
      if (currentStep <= steps) {
        setStats({
          donors: Math.floor(increment.donors * currentStep),
          donations: Math.floor(increment.donations * currentStep),
          lives: Math.floor(increment.lives * currentStep),
        })
      } else {
        setStats(targetStats)
        clearInterval(interval)
      }
    }, duration / steps)

    return () => clearInterval(interval)
  }, [])

  const features = [
    {
      icon: FiUsers,
      title: 'Find Donors',
      description: 'Search for blood donors by blood type and location in seconds.',
    },
    {
      icon: FiDroplet,
      title: 'Request Blood',
      description: 'Submit urgent blood requirements and connect with donors instantly.',
    },
    {
      icon: FiCheckCircle,
      title: 'Track Status',
      description: 'Monitor your donation history and blood request status in real-time.',
    },
  ]

  const steps = [
    { number: '01', title: 'Register', description: 'Create your account and provide your details' },
    { number: '02', title: 'Verify', description: 'Complete your profile with blood type and health info' },
    { number: '03', title: 'Donate', description: 'Connect with those in need and save lives' },
  ]

  return (
    <div className="min-h-screen">
      <motion.section
        className="relative gradient-bg-red text-white py-20 md:py-32 overflow-hidden"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              className="text-4xl md:text-6xl font-bold mb-6"
              variants={slideUp}
            >
              Save Lives Through
              <span className="block mt-2">Blood Donation</span>
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl mb-8 text-gray-100"
              variants={slideUp}
            >
              Connect donors with those in need. Every drop counts, every donation matters.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              variants={slideUp}
            >
              <Link to="/register">
                <AnimatedButton variant="secondary" className="bg-white text-primary-600 hover:bg-gray-100">
                  Become a Donor
                  <FiArrowRight className="inline ml-2" />
                </AnimatedButton>
              </Link>
              <Link to="/request-blood">
                <AnimatedButton variant="outline" className="border-white text-white hover:bg-white hover:text-primary-600">
                  Request Blood
                </AnimatedButton>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div
              className="text-center"
              variants={slideUp}
            >
              <div className="text-5xl font-bold text-primary-600 mb-2">
                {stats.donors.toLocaleString()}+
              </div>
              <div className="text-gray-600 font-medium">Registered Donors</div>
            </motion.div>
            <motion.div
              className="text-center"
              variants={slideUp}
            >
              <div className="text-5xl font-bold text-primary-600 mb-2">
                {stats.donations.toLocaleString()}+
              </div>
              <div className="text-gray-600 font-medium">Successful Donations</div>
            </motion.div>
            <motion.div
              className="text-center"
              variants={slideUp}
            >
              <div className="text-5xl font-bold text-primary-600 mb-2">
                {stats.lives.toLocaleString()}+
              </div>
              <div className="text-gray-600 font-medium">Lives Saved</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Three simple steps to start saving lives
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={slideUp}>
                <AnimatedCard className="text-center h-full">
                  <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="text-primary-600 text-2xl" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </AnimatedCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Become a Donor
            </h2>
            <p className="text-xl text-gray-600">
              Join our community and make a difference
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {steps.map((step, index) => (
              <motion.div key={index} variants={slideUp}>
                <AnimatedCard className="text-center">
                  <div className="text-6xl font-bold text-primary-100 mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </AnimatedCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <motion.section
        className="py-20 gradient-bg-red text-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4 text-center">
          <FiHeart className="text-6xl mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of donors who are saving lives every day
          </p>
          <Link to="/register">
            <AnimatedButton variant="secondary" className="bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4">
              Register as a Donor Today
              <FiArrowRight className="inline ml-2" />
            </AnimatedButton>
          </Link>
        </div>
      </motion.section>
    </div>
  )
}
