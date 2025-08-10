import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { investmentData } from '../../data/mockData';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// Enregistrer les composants ChartJS
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const InvestmentChart: React.FC = () => {
  // Options pour le graphique
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top' as const,
        labels: {
          color: 'rgb(107, 114, 128)',
          font: {
            size: 12,
            family: "'Inter', sans-serif"
          }
        }
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        titleColor: '#111827',
        bodyColor: '#374151',
        borderColor: 'rgba(229, 231, 235, 1)',
        borderWidth: 1,
        padding: 10,
        bodyFont: {
          size: 12,
          family: "'Inter', sans-serif"
        },
        titleFont: {
          size: 14,
          weight: 'bold',
          family: "'Inter', sans-serif"
        },
        callbacks: {
          label: function(context: any) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              label += new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(context.parsed.y);
            }
            return label;
          }
        }
      },
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: 'rgb(107, 114, 128)'
        }
      },
      y: {
        grid: {
          color: 'rgba(243, 244, 246, 1)',
          drawBorder: false
        },
        ticks: {
          color: 'rgb(107, 114, 128)',
          callback: function(value: any) {
            return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);
          }
        }
      }
    },
    elements: {
      line: {
        tension: 0.4
      },
      point: {
        radius: 3,
        hoverRadius: 6
      }
    },
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
  };

  // Données pour le graphique
  const data = {
    labels: investmentData.map(d => d.month),
    datasets: [
      {
        label: 'Investissements',
        data: investmentData.map(d => d.value),
        borderColor: 'rgba(59, 130, 246, 1)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4
      }
    ],
  };

  // Animation lorsque le graphique apparaît dans le viewport
  const chartVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={chartVariants}
      className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-700"
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-800 dark:text-white">Évolution des investissements</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Visualisation sur les 8 derniers mois</p>
        </div>
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1.5 text-xs font-medium text-gray-500 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 rounded-md transition-colors">1M</button>
          <button className="px-3 py-1.5 text-xs font-medium text-white bg-blue-600 rounded-md">6M</button>
          <button className="px-3 py-1.5 text-xs font-medium text-gray-500 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 rounded-md transition-colors">1A</button>
          <button className="px-3 py-1.5 text-xs font-medium text-gray-500 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 rounded-md transition-colors">Max</button>
        </div>
      </div>

      <div className="h-[300px]">
        <Line options={options} data={data} />
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-700 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Investissement total</p>
          <p className="text-base font-semibold text-gray-800 dark:text-white">
            {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(
              investmentData.reduce((sum, item) => sum + item.value, 0)
            )}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Dernier mois</p>
          <p className="text-base font-semibold text-gray-800 dark:text-white">
            {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(
              investmentData[investmentData.length - 1].value
            )}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Croissance moyenne</p>
          <p className="text-base font-semibold text-green-600 dark:text-green-400">+12.8%</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Prévision mensuelle</p>
          <p className="text-base font-semibold text-blue-600 dark:text-blue-400">
            {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(220000)}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default InvestmentChart;
