import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Hero: React.FC = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section id="accueil" className="relative min-h-screen flex items-center bg-gradient-to-b from-blue-600 via-blue-500 to-blue-400 overflow-hidden">
      {/* Background animated shapes */}
      <div className="absolute inset-0 overflow-hidden z-0">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white bg-opacity-10"
            style={{
              width: `${Math.random() * 300 + 100}px`,
              height: `${Math.random() * 300 + 100}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 z-10">
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between"
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          <motion.div className="w-full md:w-1/2 text-white mb-10 md:mb-0" variants={itemVariants}>
            <motion.span
              className="inline-block bg-yellow-400 text-blue-900 px-4 py-1 rounded-full mb-4 font-bold tracking-wider"
              whileHover={{ scale: 1.05 }}
            >
              ASSOCIATION DE FORMATION
            </motion.span>
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              variants={itemVariants}
            >
              Apprenez ensemble, <br />
              <span className="text-yellow-300">évoluez en groupe</span>
            </motion.h1>
            <motion.p
              className="text-xl mb-8 max-w-lg opacity-90"
              variants={itemVariants}
            >
              Découvrez nos formations collectives qui favorisent l'entraide, le partage de connaissances et une expérience d'apprentissage enrichissante.
            </motion.p>
            <motion.div className="flex flex-wrap gap-4" variants={itemVariants}>
              <motion.button
                className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Nos formations
              </motion.button>
              <motion.button
                className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-600 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                En savoir plus
              </motion.button>
            </motion.div>
          </motion.div>

          <motion.div
            className="w-full md:w-1/2 relative"
            variants={itemVariants}
          >
            <motion.div
              className="relative z-10 rounded-lg shadow-2xl overflow-hidden"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1171&q=80"
                alt="Formation en groupe"
                className="w-full h-auto rounded-lg"
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-tr from-blue-900 to-transparent opacity-40"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ delay: 0.5 }}
              />
            </motion.div>
            <motion.div
              className="absolute -bottom-10 -right-10 w-64 h-64 bg-yellow-400 rounded-full opacity-30 z-0"
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />
          </motion.div>
        </motion.div>
      </div>
      
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white"
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: [0, 10, 0], opacity: 1 }}
        transition={{ 
          y: { 
            repeat: Infinity, 
            duration: 2,
            ease: "easeInOut" 
          },
          opacity: {
            delay: 1,
            duration: 1
          }
        }}
      >
        <a href="#formations" className="flex flex-col items-center">
          <span className="mb-2 text-sm font-medium">Découvrir</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
