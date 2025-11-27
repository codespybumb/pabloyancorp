import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { ShoppingCart, GraduationCap, Car } from 'lucide-react';

const CaseCard = ({ icon: Icon, title, subtitle, metrics, delay }) => {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.6 }}
      className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 transition-all duration-300 hover:shadow-2xl group"
    >
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-8 h-8 text-white" />
      </div>
      
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        {subtitle}
      </p>
      
      <div className="space-y-3">
        {metrics.map((metric, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {metric}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const CaseStudies = () => {
  const cases = [
    {
      icon: ShoppingCart,
      title: 'TWO-E',
      subtitle: 'E-commerce Performance',
      metrics: [
        'US$650k/m media spend',
        '300 → 650 vendas/mês',
        'ROAS consistente acima de 3.5x'
      ]
    },
    {
      icon: GraduationCap,
      title: 'Aliança América',
      subtitle: 'Education & Lead Generation',
      metrics: [
        '3.1x leads gerados',
        '+38% taxa de conversão',
        'CPL reduzido em 35%'
      ]
    },
    {
      icon: Car,
      title: 'Renault',
      subtitle: 'Automotive - Nacional',
      metrics: [
        'CPA −42% em 6 meses',
        'Campanha nacional',
        'Otimização full-funnel'
      ]
    }
  ];

  return (
    <section id="cases" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Case Studies
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Deep dives into transformative campaigns that redefined performance benchmarks.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {cases.map((caseItem, index) => (
            <CaseCard
              key={index}
              icon={caseItem.icon}
              title={caseItem.title}
              subtitle={caseItem.subtitle}
              metrics={caseItem.metrics}
              delay={index * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;