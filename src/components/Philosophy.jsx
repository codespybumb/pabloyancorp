import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { Zap, Target, Database as DatabaseIcon, TrendingUp } from 'lucide-react';

const PhilosophyCard = ({ icon: Icon, text, delay }) => {
  const [ref, isInView] = useInView({ threshold: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay, duration: 0.5 }}
      className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 border border-blue-200 dark:border-gray-600 hover:shadow-xl transition-all duration-300"
    >
      <Icon className="w-10 h-10 text-blue-600 dark:text-blue-400 mb-4" />
      <p className="text-lg font-medium text-gray-900 dark:text-white leading-relaxed">
        {text}
      </p>
    </motion.div>
  );
};

const Philosophy = () => {
  const philosophies = [
    { icon: Zap, text: 'Creatives die fast. Systems last.' },
    { icon: Target, text: 'Strategy wins over tools.' },
    { icon: DatabaseIcon, text: 'Data must be untangled before scaling.' },
    { icon: TrendingUp, text: 'Scaling is removing friction — not spending more.' },
  ];

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Philosophy
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            The foundational beliefs that drive every strategic decision.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {philosophies.map((philosophy, index) => (
            <PhilosophyCard
              key={index}
              icon={philosophy.icon}
              text={philosophy.text}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Philosophy;