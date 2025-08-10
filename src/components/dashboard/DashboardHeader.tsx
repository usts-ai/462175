import React from 'react';
import { motion } from 'framer-motion';
import { performanceMetrics } from '../../data/mockData';

const DashboardHeader: React.FC = () => {
  return (
    <div className="mb-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
            Tableau de bord
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Bienvenue, explorez vos investissements IA en temps réel
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 md:mt-0"
        >
          <button className="bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Nouvel investissement
          </button>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6"
      >
        {performanceMetrics.map((metric, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 border border-gray-100 dark:border-gray-700"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{metric.label}</p>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mt-1">{metric.value}</h3>
              </div>
              <div className={`
                px-2.5 py-1 rounded-full text-xs font-medium flex items-center
                ${metric.trend === 'up' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 
                  metric.trend === 'down' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' : 
                  'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'}
              `}>
                <svg 
                  className={`w-3 h-3 mr-1 ${
                    metric.trend === 'up' ? 'text-green-600 dark:text-green-400' : 
                    metric.trend === 'down' ? 'text-red-600 dark:text-red-400' : 
                    'text-blue-600 dark:text-blue-400'}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {metric.trend === 'up' ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                  ) : metric.trend === 'down' ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
                  )}
                </svg>
                {metric.change}
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
              <div className="flex items-center">
                <div className={`
                  w-2 h-2 rounded-full mr-2
                  ${metric.trend === 'up' ? 'bg-green-500' : 
                    metric.trend === 'down' ? 'bg-red-500' : 
                    'bg-blue-500'}
                `}></div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {metric.trend === 'up' 
                    ? 'En hausse depuis le dernier mois' 
                    : metric.trend === 'down' 
                      ? 'En baisse depuis le dernier mois'
                      : 'Stable depuis le dernier mois'}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default DashboardHeader;
