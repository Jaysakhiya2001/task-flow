import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export const EmptyState = ({ icon, title, description, action }: EmptyStateProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col items-center justify-center py-16 px-6 text-center"
  >
    <div className="w-16 h-16 rounded-2xl bg-surface-800/50 border border-surface-700/50 flex items-center justify-center mb-5 text-surface-400">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-surface-200 mb-2">{title}</h3>
    <p className="text-sm text-surface-400 max-w-sm mb-6">{description}</p>
    {action}
  </motion.div>
);
