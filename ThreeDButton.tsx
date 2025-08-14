'use client'
import { motion } from 'framer-motion'
import { cn } from '../lib/utils'
export default function ThreeDButton({ children, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { className?: string }){
  return (
    <motion.button whileTap={{ scale: .98 }} className={cn('btn-3d', className)} {...props}>{children}</motion.button>
  )
}
