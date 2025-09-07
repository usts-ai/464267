import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface FormationCardProps {
  title: string;
  description: string;
  image: string;
  duration: string;
  level: string;
  index: number;
}

const FormationCard: React.FC<FormationCardProps> = ({ title, description, image, duration, level, index }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.2,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      initial="hidden"
      animate={controls}
      className="bg-white rounded-xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300"
      whileHover={{ y: -10 }}
    >
      <div className="relative overflow-hidden h-48">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute top-0 left-0 bg-blue-600 text-white py-1 px-3 rounded-br-lg font-medium text-sm">
          {level}
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center mb-3">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 text-blue-500">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="ml-2 text-sm text-gray-600">{duration}</span>
        </div>
        <h3 className="text-xl font-bold mb-2 text-gray-800">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <motion.button
          className="w-full bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-2 px-4 rounded-lg transition-colors duration-300"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          Voir les détails
        </motion.button>
      </div>
    </motion.div>
  );
};

const Formations: React.FC = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const formationsData = [
    {
      title: "Développement personnel en groupe",
      description: "Apprenez à développer votre confiance en soi et votre leadership dans un environnement collaboratif.",
      image: "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      duration: "12 semaines",
      level: "Tous niveaux",
    },
    {
      title: "Communication efficace",
      description: "Perfectionnez vos compétences en communication orale et écrite pour mieux collaborer en équipe.",
      image: "https://images.unsplash.com/photo-1552581234-26160f608093?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      duration: "8 semaines",
      level: "Intermédiaire",
    },
    {
      title: "Gestion de projet collaborative",
      description: "Maîtrisez les méthodologies agiles et les outils de gestion de projet en équipe.",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      duration: "10 semaines",
      level: "Avancé",
    },
    {
      title: "Créativité et innovation collective",
      description: "Développez votre créativité et apprenez à innover en groupe grâce à des méthodes collaboratives.",
      image: "https://images.unsplash.com/photo-1558403194-611308249627?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      duration: "6 semaines",
      level: "Tous niveaux",
    },
    {
      title: "Intelligence émotionnelle au travail",
      description: "Améliorez vos relations professionnelles grâce à une meilleure compréhension des émotions.",
      image: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      duration: "8 semaines",
      level: "Intermédiaire",
    },
    {
      title: "Leadership et management d'équipe",
      description: "Développez vos compétences en leadership pour mieux diriger et motiver votre équipe.",
      image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      duration: "14 semaines",
      level: "Avancé",
    }
  ];

  return (
    <section id="formations" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          ref={ref}
          variants={headerVariants}
          initial="hidden"
          animate={controls}
        >
          <span className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full font-medium text-sm mb-4">
            NOS PROGRAMMES
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
            Découvrez nos formations en groupe
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Des formations conçues pour favoriser l'apprentissage collaboratif, l'échange d'idées 
            et le développement de compétences essentielles dans un environnement stimulant.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {formationsData.map((formation, index) => (
            <FormationCard
              key={index}
              title={formation.title}
              description={formation.description}
              image={formation.image}
              duration={formation.duration}
              level={formation.level}
              index={index}
            />
          ))}
        </div>

        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir toutes nos formations
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Formations;
