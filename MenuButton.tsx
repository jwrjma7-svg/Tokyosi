'use client'
import { motion } from 'framer-motion'
import { Menu } from 'lucide-react'
export default function MenuButton({ onClick }: { onClick: () => void }){
  return (
    <motion.button whileTap={{ scale: .95 }} aria-label="menu" className="icon-3d w-12 h-12" onClick={onClick}>
      <Menu className="text-white" />
    </motion.button>
  )
}
