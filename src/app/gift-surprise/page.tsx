'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Gift, Star, Heart, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function GiftSurprise() {
  const [openedBoxes, setOpenedBoxes] = useState([false, false, false]);
  const [revealedGifts, setRevealedGifts] = useState([false, false, false]);
  const [sparkles, setSparkles] = useState<Array<{id: number, x: number, y: number}>>([]);

  useEffect(() => {
    // Generate random positions for sparkles only on client side
    const newSparkles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight
    }));
    setSparkles(newSparkles);
  }, []);

  const gifts = [
    {
      title: 'Makan Malam Romantis',
      description: 'Makan malam di restoran favoritmu dengan pemandangan indah',
      icon: Heart,
      color: 'from-pink-400 to-rose-500'
    },
    {
      title: 'Hiburan Spesial',
      description: 'Nonton film pilihanmu di bioskop atau streaming di rumah',
      icon: Star,
      color: 'from-purple-400 to-indigo-500'
    },
    {
      title: 'Petualangan Bersama',
      description: 'Jalan-jalan seharian ke tempat impianmu',
      icon: Sparkles,
      color: 'from-blue-400 to-cyan-500'
    }
  ];

  const handleBoxClick = (index: number) => {
    if (!openedBoxes[index]) {
      setOpenedBoxes(prev => {
        const newOpened = [...prev];
        newOpened[index] = true;
        return newOpened;
      });
      
      setTimeout(() => {
        setRevealedGifts(prev => {
          const newRevealed = [...prev];
          newRevealed[index] = true;
          return newRevealed;
        });
      }, 800);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-500 via-indigo-500 to-blue-500 p-4 md:p-8 overflow-hidden">
      {/* Floating sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {sparkles.map((sparkle) => (
          <motion.div
            key={sparkle.id}
            className="absolute"
            initial={{ 
              x: sparkle.x,
              y: sparkle.y,
              scale: 0,
              rotate: 0
            }}
            animate={{ 
              scale: [0, 1, 0],
              rotate: 360,
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: Math.random() * 2 + 2,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut"
            }}
          >
            <Sparkles className="w-6 h-6 text-yellow-300" />
          </motion.div>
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
              <Gift className="w-10 h-10 text-white" />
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
            Kado Misteri 🎁
          </motion.h2>
          
          <motion.div 
            className="h-1 w-24 bg-white/50 mx-auto rounded-full"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
          
          <motion.p 
            className="text-white/80 mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Klik kotak untuk membuka hadiah spesialmu!
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {gifts.map((gift, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.6,
                delay: index * 0.2,
                ease: "easeOut"
              }}
              className="relative"
            >
              <motion.div
                className={`h-64 rounded-2xl shadow-xl overflow-hidden cursor-pointer relative ${
                  openedBoxes[index] ? 'bg-white' : 'bg-linear-to-br from-purple-600 to-indigo-600'
                }`}
                whileHover={{ 
                  scale: openedBoxes[index] ? 1.02 : 1.05,
                  transition: { duration: 0.3 }
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleBoxClick(index)}
              >
                {/* Gift box (closed state) */}
                {!openedBoxes[index] && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                    <motion.div
                      animate={{ 
                        y: [0, -10, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <Gift className="w-16 h-16 text-white mb-4" />
                    </motion.div>
                    <motion.h3 
                      className="text-xl font-bold text-white text-center"
                      animate={{ 
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      Kado #{index + 1}
                    </motion.h3>
                    <motion.p 
                      className="text-white/80 text-center mt-2"
                      initial={{ opacity: 0.7 }}
                      whileHover={{ opacity: 1 }}
                    >
                      Klik untuk membuka
                    </motion.p>
                  </div>
                )}

                {/* Opening animation */}
                {openedBoxes[index] && !revealedGifts[index] && (
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-purple-600 to-indigo-600"
                    initial={{ scale: 1 }}
                    animate={{ scale: 1.2 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      animate={{ 
                        rotate: [0, 360],
                        scale: [1, 2, 0],
                      }}
                      transition={{
                        duration: 0.8,
                        ease: "easeInOut"
                      }}
                    >
                      <Sparkles className="w-24 h-24 text-yellow-400" />
                    </motion.div>
                    
                    {/* Multiple sparkles for better effect */}
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute"
                        style={{
                          top: '50%',
                          left: '50%',
                        }}
                        initial={{ 
                          x: 0,
                          y: 0,
                          scale: 0,
                          opacity: 1
                        }}
                        animate={{ 
                          x: Math.cos((i / 8) * Math.PI * 2) * 100,
                          y: Math.sin((i / 8) * Math.PI * 2) * 100,
                          scale: [0, 1.5, 0],
                          opacity: [1, 1, 0]
                        }}
                        transition={{
                          duration: 0.8,
                          ease: "easeOut"
                        }}
                      >
                        <Sparkles className="w-8 h-8 text-yellow-300" />
                      </motion.div>
                    ))}
                  </motion.div>
                )}

                {/* Revealed gift */}
                {revealedGifts[index] && (
                  <motion.div
                    className="h-full flex flex-col items-center justify-center p-6 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <motion.div
                      className={`w-16 h-16 rounded-full bg-linear-to-br ${gift.color} flex items-center justify-center mb-4`}
                      animate={{ 
                        rotate: [0, 10, -10, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <gift.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{gift.title}</h3>
                    <p className="text-gray-600 mb-4">{gift.description}</p>
                    <motion.div
                      className="mt-2 px-4 py-2 bg-linear-to-r from-purple-500 to-indigo-500 text-white rounded-full text-sm font-medium"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Siap digunakan!
                    </motion.div>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <motion.p 
            className="text-white/80 text-sm"
            whileHover={{ scale: 1.05 }}
          >
            ✨ Semua hadiah bisa kamu gunakan kapan saja! ✨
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