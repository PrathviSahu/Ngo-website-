export type BloodType = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-'

export type UrgencyLevel = 'urgent' | 'normal'

export type RequirementStatus = 'pending' | 'fulfilled'

export interface User {
  id: string
  name: string
  email: string
  phone: string
  blood_type: BloodType
  address: string
  created_at: string
  updated_at: string
}

export interface BloodDonor {
  id: string
  user_id: string
  last_donation_date: string | null
  health_status: string
  availability_status: boolean
  created_at: string
  updated_at: string
  user?: User
}

export interface BloodRequirement {
  id: string
  patient_name: string
  blood_type: BloodType
  quantity: number
  hospital_name: string
  urgency_level: UrgencyLevel
  contact_person: string
  contact_number: string
  description: string
  status: RequirementStatus
  created_at: string
  updated_at: string
}

export interface Donation {
  id: string
  donor_id: string
  requirement_id: string
  donation_date: string
  quantity_donated: number
  status: string
  created_at: string
}

export interface Notification {
  id: string
  user_id: string
  message: string
  type: string
  read_status: boolean
  created_at: string
}
