import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { FiSearch, FiAlertCircle, FiDroplet, FiMapPin, FiPhone } from 'react-icons/fi'
import { supabase } from '../lib/supabase'
import { BloodRequirement, BloodType } from '../types'
import { AnimatedCard } from '../components/Common/AnimatedCard'
import { AnimatedBadge } from '../components/Common/AnimatedBadge'
import { LoadingSpinner } from '../components/Common/LoadingSpinner'
import { slideUp, staggerContainer } from '../animations/variants'

export const BloodRequests = () => {
  const [requests, setRequests] = useState<BloodRequirement[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [bloodTypeFilter, setBloodTypeFilter] = useState<BloodType | ''>('')
  const [urgencyFilter, setUrgencyFilter] = useState<'urgent' | 'normal' | ''>('')

  const bloodTypes: BloodType[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

  useEffect(() => {
    fetchRequests()
    
    const subscription = supabase
      .channel('blood_requirements_changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'blood_requirements' },
        () => {
          fetchRequests()
        }
      )
      .subscribe()

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const fetchRequests = async () => {
    try {
      const { data, error } = await supabase
        .from('blood_requirements')
        .select('*')
        .eq('status', 'pending')
        .order('created_at', { ascending: false })

      if (error) throw error
      setRequests(data || [])
    } catch (error) {
      console.error('Error fetching requests:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredRequests = requests.filter((request) => {
    const matchesSearch = request.patient_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.hospital_name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesBloodType = !bloodTypeFilter || request.blood_type === bloodTypeFilter
    const matchesUrgency = !urgencyFilter || request.urgency_level === urgencyFilter
    return matchesSearch && matchesBloodType && matchesUrgency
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Blood Requirements</h1>
          <p className="text-xl text-gray-600">Help save lives by donating blood</p>
        </motion.div>

        <motion.div
          className="max-w-5xl mx-auto mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by patient or hospital..."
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
            <select
              value={urgencyFilter}
              onChange={(e) => setUrgencyFilter(e.target.value as 'urgent' | 'normal' | '')}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">All Urgency Levels</option>
              <option value="urgent">Urgent</option>
              <option value="normal">Normal</option>
            </select>
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {filteredRequests.map((request) => (
            <motion.div key={request.id} variants={slideUp}>
              <AnimatedCard className={request.urgency_level === 'urgent' ? 'border-2 border-red-500' : ''}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-3 ${
                      request.urgency_level === 'urgent' ? 'bg-red-100' : 'bg-primary-100'
                    }`}>
                      <FiDroplet className={`text-xl ${
                        request.urgency_level === 'urgent' ? 'text-red-600' : 'text-primary-600'
                      }`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{request.patient_name}</h3>
                      <p className="text-gray-500 text-sm">{request.blood_type} - {request.quantity} units</p>
                    </div>
                  </div>
                  <AnimatedBadge 
                    variant={request.urgency_level === 'urgent' ? 'danger' : 'info'}
                    pulse={request.urgency_level === 'urgent'}
                  >
                    {request.urgency_level}
                  </AnimatedBadge>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600 text-sm">
                    <FiMapPin className="mr-2" />
                    <span>{request.hospital_name}</span>
                  </div>
                  <div className="flex items-center text-gray-600 text-sm">
                    <FiPhone className="mr-2" />
                    <span>{request.contact_number}</span>
                  </div>
                </div>

                {request.urgency_level === 'urgent' && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                    <div className="flex items-center text-red-800 text-sm">
                      <FiAlertCircle className="mr-2" />
                      <span className="font-semibold">Urgent: Immediate assistance required</span>
                    </div>
                  </div>
                )}

                <p className="text-gray-600 text-sm mb-4">{request.description}</p>

                <div className="flex items-center justify-between pt-4 border-t">
                  <p className="text-xs text-gray-500">
                    Contact: {request.contact_person}
                  </p>
                  <p className="text-xs text-gray-500">
                    Posted {new Date(request.created_at).toLocaleDateString()}
                  </p>
                </div>
              </AnimatedCard>
            </motion.div>
          ))}
        </motion.div>

        {filteredRequests.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-xl text-gray-500">No blood requirements found</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
