'use client';

import { motion } from 'framer-motion';
import { Heart, Camera, Sparkles, Gift, Star } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Home() {
  const [windowSize, setWindowSize] = useState({
    width: 0,
    height: 0
  });

  useEffect(() => {
    // Fungsi untuk memperbarui ukuran window
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    // Set ukuran awal
    handleResize();
    
    // Tambahkan event listener untuk resize
    window.addEventListener('resize', handleResize);
    
    // Bersihkan event listener saat komponen unmount
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const gifts = [
    {
      id: 1,
      title: 'Kartu Ucapan',
      icon: Heart,
      color: 'from-pink-400 to-rose-500',
      href: '/gift-card',
      delay: 0
    },
    {
      id: 2,
      title: 'Galeri Foto',
      icon: Camera,
      color: 'from-blue-400 to-cyan-500',
      href: '/gift-gallery',
      delay: 0.2
    },
    {
      id: 3,
      title: 'Hadiah Spesial',
      icon: Gift,
      color: 'from-purple-400 to-indigo-500',
      href: '/gift-surprise',
      delay: 0.4
    }
  ];

  // Fungsi untuk mendapatkan bentuk confetti acak
  const getRandomConfettiShape = () => {
    const shapes = ['circle', 'square', 'triangle', 'star'];
    return shapes[Math.floor(Math.random() * shapes.length)];
  };

  // Fungsi untuk mendapatkan warna confetti acak
  const getRandomConfettiColor = () => {
    const colors = ['bg-pink-300', 'bg-blue-300', 'bg-yellow-300', 'bg-green-300', 'bg-purple-300'];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4 overflow-hidden">
      {/* Floating confetti animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => {
          const shape = getRandomConfettiShape();
          const color = getRandomConfettiColor();
          const size = Math.random() * 8 + 4; // 4px to 12px
          
          return (
            <motion.div
              key={i}
              className={`absolute ${color} ${shape === 'circle' ? 'rounded-full' : shape === 'triangle' ? 'clip-triangle' : ''}`}
              style={{ 
                width: `${size}px`, 
                height: `${size}px`,
                clipPath: shape === 'triangle' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 'none'
              }}
              initial={{ 
                x: Math.random() * (windowSize.width || 1000),
                y: -20,
                scale: Math.random() * 0.5 + 0.5,
                rotate: 0
              }}
              animate={{ 
                y: (windowSize.height || 1000) + 20,
                rotate: 360,
                x: Math.random() * (windowSize.width || 1000)
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 5
              }}
            />
          );
        })}
      </div>

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-10 left-10 text-yellow-300/20"
          animate={{ 
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Star className="w-16 h-16" />
        </motion.div>
        
        <motion.div
          className="absolute bottom-10 right-10 text-white/20"
          animate={{ 
            rotate: [0, -15, 15, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3
          }}
        >
          <Sparkles className="w-16 h-16" />
        </motion.div>
      </div>

      <div className="max-w-6xl w-full relative z-10">
        {/* Title Animation */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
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
              <Gift className="w-12 h-12 text-white" />
            </motion.div>
          </motion.div>
          
          <motion.h1 
            className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg"
            animate={{ 
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            🎉 Happy Birthday! 🎉
          </motion.h1>
          
          <motion.div 
            className="h-1 w-32 bg-white/50 mx-auto rounded-full mb-4"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
          
          <motion.p 
            className="text-xl md:text-2xl text-white/90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Pilih salah satu kado di bawah ini!
          </motion.p>
        </motion.div>

        {/* Gift Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {gifts.map((gift) => {
            const Icon = gift.icon;
            return (
              <motion.div
                key={gift.id}
                initial={{ opacity: 0, scale: 0.5, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ 
                  duration: 0.6,
                  delay: gift.delay,
                  ease: "easeOut"
                }}
                whileHover={{ 
                  scale: 1.05,
                  rotate: [0, -2, 2, -2, 0],
                  transition: { duration: 0.3 }
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href={gift.href}>
                  <div className={`bg-linear-to-br ${gift.color} rounded-2xl shadow-2xl p-8 h-64 flex flex-col items-center justify-center space-y-4 cursor-pointer relative overflow-hidden group`}>
                    {/* Shine effect */}
                    <motion.div 
                      className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: '100%' }}
                      transition={{ duration: 0.6 }}
                    />
                    
                    {/* Floating decorative element */}
                    <motion.div 
                      className="absolute top-3 right-3 text-white/30"
                      animate={{ 
                        rotate: [0, 15, -15, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: gift.delay
                      }}
                    >
                      <Star className="w-5 h-5" />
                    </motion.div>
                    
                    <motion.div 
                      className="bg-white/20 backdrop-blur-sm rounded-full p-6 relative z-10"
                      animate={{ 
                        rotate: [0, 10, -10, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      whileHover={{ 
                        scale: 1.1,
                        transition: { duration: 0.3 }
                      }}
                    >
                      <Icon className="w-12 h-12 text-white" />
                    </motion.div>
                    
                    <h3 className="text-2xl font-bold text-white relative z-10">
                      {gift.title}
                    </h3>
                    
                    <motion.div 
                      className="text-white/80 text-sm font-medium relative z-10"
                      initial={{ opacity: 0.7 }}
                      whileHover={{ opacity: 1 }}
                    >
                      Klik untuk membuka 🎁
                    </motion.div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Decorative elements at the bottom */}
        <motion.div 
          className="flex justify-center mt-12 space-x-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="w-3 h-3 bg-white/50 rounded-full"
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
      </div>
    </div>
  );
}