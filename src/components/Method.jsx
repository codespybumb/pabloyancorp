import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { Search, Cpu, Palette, Network, Rocket, Database as DatabaseIcon, RefreshCw, Zap } from 'lucide-react';

const MethodStep = ({ number, icon: Icon, title, delay }) => {
  const [ref, isInView] = useInView({ threshold: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay, duration: 0.5 }}
      className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 transition-all duration-300 hover:shadow-lg"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
            {number}
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {title}
            </h3>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Method = () => {
  const steps = [
    { icon: Search, title: 'Diagnosis' },
    { icon: Cpu, title: 'Architecture' },
    { icon: Palette, title: 'Creative Systems' },
    { icon: Network, title: 'Funnel Engineering' },
    { icon: Rocket, title: 'Media Execution' },
    { icon: DatabaseIcon, title: 'Data Orchestration' },
    { icon: RefreshCw, title: 'Optimization Loops' },
    { icon: Zap, title: 'Scale & Harden' },
  ];

  return (
    <section id="method" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            My Method
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            An 8-step framework that transforms brands into scalable performance engines.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <MethodStep
              key={index}
              number={index + 1}
              icon={step.icon}
              title={step.title}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Method;