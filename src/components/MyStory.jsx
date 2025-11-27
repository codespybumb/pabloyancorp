import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';

const MyStory = () => {
  const [ref, isInView] = useInView({ threshold: 0.3 });

  return (
    <section id="my-story" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            My Story
          </h2>
        </motion.div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="bg-white dark:bg-gray-800 rounded-3xl p-8 sm:p-12 border border-gray-200 dark:border-gray-700 shadow-xl"
        >
          <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            I started at 16. Came from a modest background. Worked as an apprentice, then at Renault. 
            Invested over R$20k early on learning the craft—testing, failing, iterating.
          </p>
          <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            The breakthrough came in 2022. I discovered that systems beat tactics. That psychology 
            drives performance more than platforms. That creative velocity matters more than budget size.
          </p>
          <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
            Today I build systems for growth, scaling brands across LATAM and Tier-1 markets. 
            Every campaign is an engine. Every funnel is architecture. Every result is engineered—not accidental.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default MyStory;