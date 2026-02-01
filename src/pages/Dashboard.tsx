import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { FiDroplet, FiHeart, FiUsers, FiCheckCircle } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'
import { AnimatedCard } from '../components/Common/AnimatedCard'
import { AnimatedButton } from '../components/Common/AnimatedButton'
import { AnimatedBadge } from '../components/Common/AnimatedBadge'
import { LoadingSpinner } from '../components/Common/LoadingSpinner'
import { slideUp, staggerContainer } from '../animations/variants'
import { User, BloodDonor } from '../types'
import toast from 'react-hot-toast'

export const Dashboard = () => {
  const { user: authUser } = useAuth()
  const [userProfile, setUserProfile] = useState<User | null>(null)
  const [donorProfile, setDonorProfile] = useState<BloodDonor | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (authUser) {
      fetchUserData()
    }
  }, [authUser])

  const fetchUserData = async () => {
    if (!authUser?.id) return
    
    try {
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('id', authUser.id)
        .single()

      if (userError) throw userError
      setUserProfile(userData)

      const { data: donorData } = await supabase
        .from('blood_donors')
        .select('*')
        .eq('user_id', authUser.id)
        .single()

      setDonorProfile(donorData)
    } catch (error) {
      console.error('Error fetching user data:', error)
    } finally {
      setLoading(false)
    }
  }

  const registerAsDonor = async () => {
    if (!authUser?.id) return
    
    try {
      const { error } = await supabase
        .from('blood_donors')
        .insert([
          {
            user_id: authUser.id,
            health_status: 'good',
            availability_status: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        ])

      if (error) throw error
      toast.success('Successfully registered as a donor!')
      fetchUserData()
    } catch (error: any) {
      toast.error(error.message || 'Failed to register as donor')
    }
  }

  const toggleAvailability = async () => {
    if (!donorProfile) return

    try {
      const { error } = await supabase
        .from('blood_donors')
        .update({ 
          availability_status: !donorProfile.availability_status,
          updated_at: new Date().toISOString(),
        })
        .eq('id', donorProfile.id)

      if (error) throw error
      toast.success('Availability status updated!')
      fetchUserData()
    } catch (error: any) {
      toast.error(error.message || 'Failed to update status')
    }
  }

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
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-xl text-gray-600">Welcome back, {userProfile?.name}!</p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={slideUp}>
            <AnimatedCard hover={false}>
              <div className="flex items-center">
                <div className="bg-primary-100 p-3 rounded-lg mr-4">
                  <FiDroplet className="text-primary-600 text-2xl" />
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Blood Type</p>
                  <p className="text-2xl font-bold text-gray-900">{userProfile?.blood_type}</p>
                </div>
              </div>
            </AnimatedCard>
          </motion.div>

          <motion.div variants={slideUp}>
            <AnimatedCard hover={false}>
              <div className="flex items-center">
                <div className="bg-green-100 p-3 rounded-lg mr-4">
                  <FiCheckCircle className="text-green-600 text-2xl" />
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Status</p>
                  <p className="text-xl font-bold text-gray-900">
                    {donorProfile ? (
                      donorProfile.availability_status ? 'Available' : 'Unavailable'
                    ) : (
                      'Not a Donor'
                    )}
                  </p>
                </div>
              </div>
            </AnimatedCard>
          </motion.div>

          <motion.div variants={slideUp}>
            <AnimatedCard hover={false}>
              <div className="flex items-center">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <FiUsers className="text-blue-600 text-2xl" />
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Total Donations</p>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                </div>
              </div>
            </AnimatedCard>
          </motion.div>

          <motion.div variants={slideUp}>
            <AnimatedCard hover={false}>
              <div className="flex items-center">
                <div className="bg-red-100 p-3 rounded-lg mr-4">
                  <FiHeart className="text-red-600 text-2xl" />
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Lives Saved</p>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                </div>
              </div>
            </AnimatedCard>
          </motion.div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={slideUp} className="lg:col-span-2">
            <AnimatedCard hover={false}>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile Information</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Name</p>
                    <p className="font-semibold">{userProfile?.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-semibold">{userProfile?.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p className="font-semibold">{userProfile?.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Blood Type</p>
                    <p className="font-semibold">{userProfile?.blood_type}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-gray-600">Address</p>
                    <p className="font-semibold">{userProfile?.address}</p>
                  </div>
                </div>
              </div>
            </AnimatedCard>
          </motion.div>

          <motion.div variants={slideUp}>
            <AnimatedCard hover={false}>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Donor Status</h2>
              {donorProfile ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Availability</span>
                    <AnimatedBadge 
                      variant={donorProfile.availability_status ? 'success' : 'warning'}
                      pulse={donorProfile.availability_status}
                    >
                      {donorProfile.availability_status ? 'Available' : 'Unavailable'}
                    </AnimatedBadge>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Health Status</p>
                    <p className="font-semibold capitalize">{donorProfile.health_status}</p>
                  </div>
                  {donorProfile.last_donation_date && (
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Last Donation</p>
                      <p className="font-semibold">
                        {new Date(donorProfile.last_donation_date).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                  <AnimatedButton
                    variant={donorProfile.availability_status ? 'danger' : 'primary'}
                    fullWidth
                    onClick={toggleAvailability}
                  >
                    {donorProfile.availability_status ? 'Mark Unavailable' : 'Mark Available'}
                  </AnimatedButton>
                </div>
              ) : (
                <div className="text-center py-6">
                  <p className="text-gray-600 mb-4">You are not registered as a donor yet</p>
                  <AnimatedButton variant="primary" fullWidth onClick={registerAsDonor}>
                    Register as Donor
                  </AnimatedButton>
                </div>
              )}
            </AnimatedCard>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
