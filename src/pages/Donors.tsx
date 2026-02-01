import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { FiSearch, FiMapPin, FiDroplet, FiPhone, FiMail } from 'react-icons/fi'
import { supabase } from '../lib/supabase'
import { BloodDonor, BloodType } from '../types'
import { AnimatedCard } from '../components/Common/AnimatedCard'
import { AnimatedBadge } from '../components/Common/AnimatedBadge'
import { LoadingSpinner } from '../components/Common/LoadingSpinner'
import { slideUp, staggerContainer } from '../animations/variants'

export const Donors = () => {
  const [donors, setDonors] = useState<BloodDonor[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [bloodTypeFilter, setBloodTypeFilter] = useState<BloodType | ''>('')

  const bloodTypes: BloodType[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

  useEffect(() => {
    fetchDonors()
  }, [])

  const fetchDonors = async () => {
    try {
      const { data, error } = await supabase
        .from('blood_donors')
        .select(`
          *,
          user:users(*)
        `)
        .eq('availability_status', true)
        .order('created_at', { ascending: false })

      if (error) throw error
      setDonors(data || [])
    } catch (error) {
      console.error('Error fetching donors:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredDonors = donors.filter((donor) => {
    const matchesSearch = donor.user?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         donor.user?.address.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesBloodType = !bloodTypeFilter || donor.user?.blood_type === bloodTypeFilter
    return matchesSearch && matchesBloodType
  })

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size={60} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Find Blood Donors</h1>
          <p className="text-xl text-gray-600">Connect with available donors in your area</p>
        </motion.div>

        <motion.div
          className="max-w-4xl mx-auto mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <select
              value={bloodTypeFilter}
              onChange={(e) => setBloodTypeFilter(e.target.value as BloodType | '')}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">All Blood Types</option>
              {bloodTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {filteredDonors.map((donor) => (
            <motion.div key={donor.id} variants={slideUp}>
              <AnimatedCard>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                      <FiDroplet className="text-primary-600 text-xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{donor.user?.name}</h3>
                      <p className="text-gray-500 text-sm">{donor.user?.blood_type}</p>
                    </div>
                  </div>
                  <AnimatedBadge variant="success" pulse>
                    Available
                  </AnimatedBadge>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-gray-600">
                    <FiMapPin className="mr-2" />
                    <span>{donor.user?.address}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <FiPhone className="mr-2" />
                    <span>{donor.user?.phone}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <FiMail className="mr-2" />
                    <span>{donor.user?.email}</span>
                  </div>
                </div>

                {donor.last_donation_date && (
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-xs text-gray-500">
                      Last Donation: {new Date(donor.last_donation_date).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </AnimatedCard>
            </motion.div>
          ))}
        </motion.div>

        {filteredDonors.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-xl text-gray-500">No donors found matching your criteria</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
