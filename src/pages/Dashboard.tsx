import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import DashboardHeader from '../components/dashboard/DashboardHeader';
import InvestmentChart from '../components/dashboard/InvestmentChart';
import PortfolioAllocation from '../components/dashboard/PortfolioAllocation';
import RecentTransactions from '../components/dashboard/RecentTransactions';
import AITools from '../components/dashboard/AITools';
import EventsAndNotifications from '../components/dashboard/EventsAndNotifications';

const Dashboard: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Simuler un temps de chargement
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-gradient-to-r from-[#001A38] to-[#003366]">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-4"
          >
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent inline-block">
              InvestIA
            </h1>
          </motion.div>
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatType: "loop"
            }}
          >
            <div className="h-16 w-16 border-4 border-t-blue-500 border-r-blue-300 border-b-blue-400 border-l-blue-600 rounded-full animate-spin mx-auto"></div>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-4 text-white text-lg"
          >
            Chargement de votre tableau de bord...
          </motion.p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-b from-[#007BFF] to-[#003366]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Votre plateforme d'investissement IA
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8">
              Découvrez une nouvelle façon d'investir, propulsée par l'intelligence artificielle
            </p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="inline-flex rounded-md shadow"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-white hover:bg-blue-50 md:py-4 md:text-lg md:px-8"
              >
                Démarrer maintenant
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Main Dashboard Content */}
      <main className="flex-grow -mt-10">
        <div className="container mx-auto px-4 pb-12">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6 mb-8">
            <DashboardHeader />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2">
              <InvestmentChart />
            </div>
            <div className="lg:col-span-1">
              <PortfolioAllocation />
            </div>
          </div>

          <div className="mb-8">
            <RecentTransactions />
          </div>

          <div className="mb-8">
            <AITools />
          </div>

          <EventsAndNotifications />
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Action Button for Mobile */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
        className="fixed bottom-6 right-6 md:hidden z-30"
      >
        <button className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg flex items-center justify-center">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
      </motion.div>

      {/* Toast Notification */}
      <motion.div
        initial={{ opacity: 0, y: 50, x: "-50%" }}
        animate={{ opacity: 1, y: 0, x: "-50%" }}
        transition={{ delay: 2, duration: 0.5 }}
        className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-100 dark:border-gray-700 p-4 flex items-center z-50 max-w-sm w-full"
      >
        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="ml-3 flex-1">
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            Bienvenue sur votre tableau de bord
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Découvrez nos nouvelles fonctionnalités IA pour optimiser vos investissements
          </p>
        </div>
        <button className="ml-4 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </motion.div>
    </div>
  );
};

export default Dashboard;
