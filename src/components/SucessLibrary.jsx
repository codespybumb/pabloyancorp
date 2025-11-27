import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { TrendingUp, TrendingDown } from 'lucide-react';

const MiniCase = ({ industry, result, delay }) => {
  const [ref, isInView] = useInView({ threshold: 0.3 });
  const isPositive = result.includes('+') || result.includes('ROAS') || result.includes('triplo');

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.4 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-400 transition-all duration-300 hover:shadow-md group"
    >
      <div className="flex items-start justify-between mb-2">
        <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
          {industry}
        </span>
        {isPositive ? (
          <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
        ) : (
          <TrendingDown className="w-4 h-4 text-blue-600 dark:text-blue-400" />
        )}
      </div>
      <p className="text-base font-semibold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
        {result}
      </p>
    </motion.div>
  );
};

const SuccessLibrary = () => {
  const cases = [
    { industry: 'Restaurante', result: 'CPL −62%, reservas +3x' },
    { industry: 'PLR', result: '+212% vendas' },
    { industry: 'Dropshipping', result: 'ROAS 3.8x' },
    { industry: 'Cursos', result: 'CPA −41%' },
    { industry: 'EAD', result: '3.1x leads' },
    { industry: 'Barbearia', result: 'fluxo +80%' },
    { industry: 'Clínica', result: 'triplo do faturamento' },
    { industry: 'Logística', result: 'CPL −48%' },
    { industry: 'Moda', result: 'ROAS 4.2x' },
    { industry: 'Automotive', result: 'CPA −42%' },
    { industry: 'Educação', result: 'conversão +38%' },
    { industry: 'Fitness', result: '300 → 650 vendas/mês' },
  ];

  return (
    <section id="success-library" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Success Library
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            12 proven transformations across diverse industries and markets.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {cases.map((caseItem, index) => (
            <MiniCase
              key={index}
              industry={caseItem.industry}
              result={caseItem.result}
              delay={index * 0.05}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessLibrary;