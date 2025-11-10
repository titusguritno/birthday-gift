'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Camera, Heart, Star, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function GiftGallery() {
  const [windowSize, setWindowSize] = useState({
    width: 0,
    height: 0
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const photos = [
    { id: 1, caption: 'Kenangan Indah 1', color: 'from-blue-300 to-cyan-300' },
    { id: 2, caption: 'Kenangan Indah 2', color: 'from-purple-300 to-pink-300' },
    { id: 3, caption: 'Kenangan Indah 3', color: 'from-green-300 to-emerald-300' },
    { id: 4, caption: 'Kenangan Indah 4', color: 'from-orange-300 to-yellow-300' }
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-500 via-cyan-500 to-teal-500 p-4 md:p-8 overflow-hidden">
      {/* Floating particles animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            initial={{ 
              x: Math.random() * (windowSize.width || 1000),
              y: Math.random() * (windowSize.height || 1000),
              scale: Math.random() * 0.5 + 0.5
            }}
            animate={{ 
              y: [0, -100, 0],
              x: [0, Math.random() * 100 - 50, 0],
              scale: [0.5, 1, 0.5],
              opacity: [0.2, 0.8, 0.2]
            }}
            transition={{
              duration: Math.random() * 8 + 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5
            }}
          />
        ))}
      </div>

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

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div 
          className="text-center mb-10"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div className="flex justify-center mb-4">
            <motion.div
              animate={{ 
                rotate: [0, 15, -15, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Camera className="w-10 h-10 text-white" />
            </motion.div>
          </motion.div>
          
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-white mb-2"
            animate={{ 
              scale: [1, 1.03, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            Kenangan Bersama 📸
          </motion.h2>
          
          <motion.div 
            className="h-1 w-24 bg-white/50 mx-auto rounded-full"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
          {photos.map((photo, index) => (
            <motion.div 
              key={photo.id}
              initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ 
                duration: 0.6,
                delay: index * 0.2,
                ease: "easeOut"
              }}
              whileHover={{ 
                scale: 1.05,
                rotate: [0, -3, 3, 0],
                transition: { duration: 0.3 }
              }}
              className="group relative"
            >
              <div className={`aspect-square bg-linear-to-br ${photo.color} rounded-xl shadow-lg overflow-hidden relative`}>
                {/* Floating decorative elements */}
                <motion.div 
                  className="absolute top-3 right-3 text-white/30"
                  animate={{ 
                    rotate: [0, 15, -15, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.5
                  }}
                >
                  <Heart className="w-5 h-5" />
                </motion.div>
                
                <motion.div 
                  className="absolute bottom-3 left-3 text-white/30"
                  animate={{ 
                    rotate: [0, -15, 15, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.5 + 1
                  }}
                >
                  <Star className="w-5 h-5" />
                </motion.div>
                
                <motion.div 
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.7, 0.3]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.3
                  }}
                >
                  <Sparkles className="w-8 h-8 text-white/30" />
                </motion.div>
                
                <motion.div 
                  className="w-full h-full flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    animate={{ 
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.3
                    }}
                  >
                    <Camera className="w-16 h-16 text-white opacity-50" />
                  </motion.div>
                </motion.div>
                
                {/* Overlay on hover */}
                <motion.div 
                  className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <motion.div
                    initial={{ y: 20 }}
                    whileHover={{ y: 0 }}
                    className="text-center"
                  >
                    <p className="text-white font-bold text-lg px-4">
                      {photo.caption}
                    </p>
                    <motion.div 
                      className="mt-2 flex justify-center"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    >
                      <Heart className="w-5 h-5 text-pink-300 fill-pink-300" />
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <motion.p 
            className="text-white/80 text-sm"
            whileHover={{ scale: 1.05 }}
          >
            * Placeholder untuk foto-foto kesayangan kita
          </motion.p>
          
          <motion.div
            className="mt-4 flex justify-center space-x-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="w-2 h-2 bg-white/50 rounded-full"
                animate={{ 
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.3
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}