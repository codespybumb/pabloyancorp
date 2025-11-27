import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { Sparkles, Activity, BarChart3, GitBranch, Video, Brain } from 'lucide-react';

const FutureCard = ({ icon: Icon, title, delay }) => {
  const [ref, isInView] = useInView({ threshold: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay, duration: 0.5 }}
      className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 transition-all duration-300 group hover:shadow-xl"
    >
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
        {title}
      </h3>
    </motion.div>
  );
};

const FutureOfMarketing = () => {
  const futures = [
    { icon: Sparkles, title: 'AI-powered creative testing' },
    { icon: Activity, title: 'Server-side tracking' },
    { icon: BarChart3, title: 'Predictive analytics' },
    { icon: GitBranch, title: 'Full-funnel orchestration' },
    { icon: Video, title: 'UGC at scale' },
    { icon: Brain, title: 'Behavioral segmentation' },
  ];

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Future of Marketing
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            The tools and methodologies defining the next era of performance marketing.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {futures.map((future, index) => (
            <FutureCard
              key={index}
              icon={future.icon}
              title={future.title}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FutureOfMarketing;