'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Heart } from 'lucide-react';
import Link from 'next/link';

export default function GiftCard() {
  return (
    <div className="min-h-screen bg-linear-to-br from-pink-500 via-rose-500 to-red-500 p-4 md:p-8">
      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Link href="/">
          <button className="mb-6 flex items-center space-x-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Kembali</span>
          </button>
        </Link>
      </motion.div>

      {/* Card Container */}
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          whileHover={{ 
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
            y: -10
          }}
          className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 relative overflow-hidden"
        >
          {/* Floating hearts */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{ 
                left: `${Math.random() * 80 + 10}%`,
                fontSize: `${Math.random() * 16 + 12}px`
              }}
              initial={{ 
                y: '100%',
                scale: 0,
                opacity: 0
              }}
              animate={{ 
                y: '-20%',
                scale: [0, 1, 0.8, 0],
                opacity: [0, 1, 1, 0],
                rotate: [0, 15, -15, 0]
              }}
              transition={{
                duration: Math.random() * 4 + 4,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut"
              }}
            >
              <Heart className="text-pink-300 fill-pink-300" />
            </motion.div>
          ))}

          <div className="text-center space-y-6 relative z-10">
            <motion.h2 
              className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-linear-to-br from-pink-500 to-rose-500"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
            >
              Selamat Ulang Tahun! 🎉
            </motion.h2>
            
            <motion.div 
              className="h-1 w-32 bg-linear-to-br from-pink-400 to-rose-400 mx-auto rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
            
            <motion.p 
              className="text-lg md:text-xl text-gray-700 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              whileHover={{ 
                scale: 1.02,
                color: "#e11d48"
              }}
            >
              Semoga hari spesialmu dipenuhi kebahagiaan, cinta, dan kenangan indah. 
              Terima kasih sudah menjadi bagian penting dalam hidupku. 
              Semoga semua impian dan harapanmu di tahun ini menjadi kenyataan!
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              whileHover={{ scale: 1.1 }}
              className="inline-block"
            >
              <motion.p 
                className="text-xl font-semibold text-rose-500 pt-4"
                animate={{ 
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                Dengan cinta ❤️
              </motion.p>
            </motion.div>
          </div>

          {/* Decorative elements */}
          <motion.div 
            className="absolute top-4 left-4 text-pink-200"
            animate={{ 
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Heart className="w-8 h-8" />
          </motion.div>
          
          <motion.div 
            className="absolute bottom-4 right-4 text-pink-200"
            animate={{ 
              rotate: [0, -10, 10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          >
            <Heart className="w-8 h-8" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}