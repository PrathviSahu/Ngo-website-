import { motion } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiUser, FiDroplet, FiMapPin, FiPhone, FiFileText, FiCheckCircle } from 'react-icons/fi'
import { supabase } from '../lib/supabase'
import { BloodType, UrgencyLevel } from '../types'
import { AnimatedButton } from '../components/Common/AnimatedButton'
import { AnimatedCard } from '../components/Common/AnimatedCard'
import { AnimatedModal } from '../components/Common/AnimatedModal'
import { slideUp, staggerContainer } from '../animations/variants'
import toast from 'react-hot-toast'

export const RequestBlood = () => {
  const [formData, setFormData] = useState({
    patient_name: '',
    blood_type: '' as BloodType | '',
    quantity: 1,
    hospital_name: '',
    urgency_level: 'normal' as UrgencyLevel,
    contact_person: '',
    contact_number: '',
    description: '',
  })
  const [loading, setLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [requestId, setRequestId] = useState('')
  const navigate = useNavigate()

  const bloodTypes: BloodType[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = e.target.type === 'number' ? parseInt(e.target.value) : e.target.value
    setFormData({
      ...formData,
      [e.target.name]: value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { data, error } = await supabase
        .from('blood_requirements')
        .insert([
          {
            ...formData,
            status: 'pending' as const,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        ])
        .select()
        .single()

      if (error) throw error

      if (data) {
        setRequestId(data.id)
        setShowSuccess(true)
        toast.success('Blood request submitted successfully!')
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit request')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setShowSuccess(false)
    navigate('/requests')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          className="text-center mb-8"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={slideUp} className="text-4xl font-bold text-gray-900 mb-4">
            Request Blood
          </motion.h1>
          <motion.p variants={slideUp} className="text-xl text-gray-600">
            Fill out the form below to submit a blood requirement
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <AnimatedCard hover={false}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="patient_name" className="block text-sm font-medium text-gray-700 mb-2">
                    Patient Name *
                  </label>
                  <div className="relative">
                    <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      id="patient_name"
                      name="patient_name"
                      type="text"
                      value={formData.patient_name}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="blood_type" className="block text-sm font-medium text-gray-700 mb-2">
                    Blood Type Required *
                  </label>
                  <div className="relative">
                    <FiDroplet className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <select
                      id="blood_type"
                      name="blood_type"
                      value={formData.blood_type}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all appearance-none"
                    >
                      <option value="">Select Blood Type</option>
                      {bloodTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-2">
                    Quantity (units) *
                  </label>
                  <input
                    id="quantity"
                    name="quantity"
                    type="number"
                    min="1"
                    value={formData.quantity}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                    placeholder="1"
                  />
                </div>

                <div>
                  <label htmlFor="urgency_level" className="block text-sm font-medium text-gray-700 mb-2">
                    Urgency Level *
                  </label>
                  <select
                    id="urgency_level"
                    name="urgency_level"
                    value={formData.urgency_level}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                  >
                    <option value="normal">Normal</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="hospital_name" className="block text-sm font-medium text-gray-700 mb-2">
                    Hospital Name *
                  </label>
                  <div className="relative">
                    <FiMapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      id="hospital_name"
                      name="hospital_name"
                      type="text"
                      value={formData.hospital_name}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                      placeholder="City General Hospital"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact_person" className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Person *
                  </label>
                  <div className="relative">
                    <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      id="contact_person"
                      name="contact_person"
                      type="text"
                      value={formData.contact_person}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                      placeholder="Contact Name"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact_number" className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Number *
                  </label>
                  <div className="relative">
                    <FiPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      id="contact_number"
                      name="contact_number"
                      type="tel"
                      value={formData.contact_number}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Details *
                  </label>
                  <div className="relative">
                    <FiFileText className="absolute left-3 top-4 text-gray-400" />
                    <textarea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all resize-none"
                      placeholder="Please provide any additional information about the requirement..."
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <AnimatedButton
                  type="submit"
                  variant="primary"
                  disabled={loading}
                  className="px-8"
                >
                  {loading ? 'Submitting...' : 'Submit Request'}
                </AnimatedButton>
              </div>
            </form>
          </AnimatedCard>
        </motion.div>
      </div>

      <AnimatedModal isOpen={showSuccess} onClose={handleClose} size="md">
        <div className="text-center py-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <FiCheckCircle className="text-green-600 text-4xl" />
          </motion.div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Request Submitted!</h2>
          <p className="text-gray-600 mb-6">
            Your blood requirement has been successfully submitted and will be visible to donors.
          </p>
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600">Tracking ID</p>
            <p className="text-lg font-mono font-bold text-primary-600">{requestId.slice(0, 8)}</p>
          </div>
          <AnimatedButton variant="primary" onClick={handleClose}>
            View All Requests
          </AnimatedButton>
        </div>
      </AnimatedModal>
    </div>
  )
}
