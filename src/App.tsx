import React from 'react'
import { motion } from 'framer-motion'
import ProgressiveCalculator from './components/ProgressiveCalculator'

function App() {
  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("/Assets/Background.jpg")' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="py-8"
      >

        <main>
          <ProgressiveCalculator />
        </main>
      </motion.div>
    </div>
  )
}

export default App
