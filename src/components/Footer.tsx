import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerLinks = [
    {
      title: "Formations",
      links: [
        { name: "Développement personnel", href: "#" },
        { name: "Communication", href: "#" },
        { name: "Gestion de projet", href: "#" },
        { name: "Leadership", href: "#" },
        { name: "Intelligence émotionnelle", href: "#" }
      ]
    },
    {
      title: "À propos",
      links: [
        { name: "Notre histoire", href: "#" },
        { name: "Notre équipe", href: "#" },
        { name: "Nos valeurs", href: "#" },
        { name: "Témoignages", href: "#" },
        { name: "FAQ", href: "#" }
      ]
    },
    {
      title: "Ressources",
      links: [
        { name: "Blog", href: "#" },
        { name: "Livre blanc", href: "#" },
        { name: "Études de cas", href: "#" },
        { name: "Vidéos", href: "#" },
        { name: "Podcast", href: "#" }
      ]
    }
  ];

  const footerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const linkVariants = {
    hidden: { opacity: 0, y: 10 },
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
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12"
          initial="hidden"
          animate="visible"
          variants={footerVariants}
        >
          <div className="lg:col-span-2">
            <motion.div variants={linkVariants}>
              <h3 className="text-2xl font-bold mb-6">FormationGroupe</h3>
              <p className="text-gray-300 mb-6 max-w-sm">
                FormationGroupe est une association spécialisée dans la formation collective, favorisant le développement personnel et professionnel à travers l'intelligence collaborative.
              </p>
              <div className="flex space-x-4">
                {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                  <motion.a
                    key={social}
                    href={`#${social}`}
                    className="bg-gray-800 hover:bg-blue-600 p-2 rounded-full transition-colors duration-300"
                    whileHover={{ scale: 1.1, backgroundColor: "#3B82F6" }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <span className="sr-only">{social}</span>
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                    </svg>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {footerLinks.map((column, columnIndex) => (
            <div key={columnIndex}>
              <motion.h4 
                className="text-lg font-bold mb-4"
                variants={linkVariants}
              >
                {column.title}
              </motion.h4>
              <ul className="space-y-2">
                {column.links.map((link, linkIndex) => (
                  <motion.li key={linkIndex} variants={linkVariants}>
                    <motion.a 
                      href={link.href} 
                      className="text-gray-300 hover:text-white transition-colors duration-200"
                      whileHover={{ x: 5 }}
                    >
                      {link.name}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        <motion.div 
          className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="mb-4 md:mb-0">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} FormationGroupe. Tous droits réservés.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-gray-400">
            <motion.a 
              href="#" 
              className="hover:text-white transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
            >
              Mentions légales
            </motion.a>
            <motion.a 
              href="#" 
              className="hover:text-white transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
            >
              Politique de confidentialité
            </motion.a>
            <motion.a 
              href="#" 
              className="hover:text-white transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
            >
              Conditions générales
            </motion.a>
            <motion.a 
              href="#" 
              className="hover:text-white transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
            >
              Cookies
            </motion.a>
          </div>
        </motion.div>

        <motion.div 
          className="text-center mt-8 text-xs text-gray-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p>Site web conçu pour la formation et l'apprentissage en groupe</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
