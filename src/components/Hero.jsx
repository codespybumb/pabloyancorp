import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';

const CounterCard = ({ value, label, delay }) => {
  const [ref, isInView] = useInView({ threshold: 0.3 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      const numericValue = parseInt(value.replace(/\D/g, ''));
      const duration = 2000;
      const steps = 60;
      const increment = numericValue / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          setCount(numericValue);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  const formatValue = (num) => {
    const original = value;
    if (original.includes('US$')) {
      return `US$${num.toLocaleString()}/mês`;
    } else if (original.includes('R$')) {
      return `R$${num.toLocaleString()}`;
    } else if (original.includes('→')) {
      return original;
    } else if (original.includes('+')) {
      return `${num}+`;
    } else {
      return num.toLocaleString();
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.5 }}
      className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700"
    >
      <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-1">
        {value.includes('→') ? value : formatValue(count)}
      </div>
      <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{label}</div>
    </motion.div>
  );
};

const Hero = () => {
  const stats = [
    { value: 'US$650.000', label: 'em e-commerce gerenciado' },
    { value: 'R$18.000.000', label: 'gerenciados em Google Ads' },
    { value: 'R$25.000.000', label: 'gerenciados em Meta Ads' },
    { value: '180+', label: 'funis construídos' },
    { value: '48', label: 'clientes atendidos' },
    { value: '300 → 650', label: 'vendas/mês como case máximo' },
  ];

  return (
    <section className="pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              I build performance engines.
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              My craft blends psychology, creative systems, data engineering and paid media. 
              I transform brands through mechanisms — not guesswork.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <CounterCard
                  key={index}
                  value={stat.value}
                  label={stat.label}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                className="w-full h-full object-cover" 
                alt="Premium modern workspace with laptop and minimal desk setup"
               src="https://images.unsplash.com/photo-1673528076919-a69be48560c6" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl opacity-20 blur-2xl"></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-600 rounded-3xl opacity-20 blur-2xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;