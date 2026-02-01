import { motion } from 'framer-motion'

export const LoadingSpinner = ({ size = 40 }: { size?: number }) => {
  return (
    <div className="flex items-center justify-center">
      <motion.div
        className="border-4 border-primary-200 border-t-primary-600 rounded-full"
        style={{ width: size, height: size }}
        animate={{ rotate: 360 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: 'linear'
        }}
      />
    </div>
  )
}

export const FullPageLoader = () => {
  return (
    <div className="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50">
      <div className="text-center">
        <LoadingSpinner size={60} />
        <p className="mt-4 text-gray-600 font-medium">Loading...</p>
      </div>
    </div>
  )
}
