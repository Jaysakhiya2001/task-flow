import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, MoreVertical, Pencil, Trash2 } from 'lucide-react';
import { cn } from '../../../lib/utils';
import type { Todo } from '../hooks/useTodos';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
  index: number;
}

export const TodoItem = ({ todo, onToggle, onEdit, onDelete, index }: TodoItemProps) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20, height: 0 }}
      transition={{ delay: index * 0.03 }}
      layout
      className="glass-card p-4 flex items-start gap-4 group"
    >
      <button
        onClick={() => onToggle(todo.id)}
        className={cn(
          'w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-200',
          todo.completed
            ? 'bg-brand-500 border-brand-500 text-white'
            : 'border-surface-500 hover:border-brand-400'
        )}
      >
        {todo.completed && <Check className="w-3 h-3" />}
      </button>

      <div className="flex-1 min-w-0">
        <p
          className={cn(
            'text-sm font-medium transition-colors duration-200',
            todo.completed ? 'text-surface-500 line-through' : 'text-surface-100'
          )}
        >
          {todo.title}
        </p>
        {todo.description && (
          <p className="text-xs text-surface-500 mt-1 line-clamp-2">{todo.description}</p>
        )}
      </div>

      <div className="relative">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="p-1.5 rounded-lg text-surface-500 opacity-0 group-hover:opacity-100 hover:text-surface-300 hover:bg-surface-700/50 transition-all"
        >
          <MoreVertical className="w-4 h-4" />
        </button>

        {showMenu && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute right-0 top-full mt-1 w-36 glass-card p-1.5 z-20"
            >
              <button
                onClick={() => {
                  setShowMenu(false);
                  onEdit(todo);
                }}
                className="flex items-center gap-2 w-full px-3 py-2 text-sm text-surface-300 hover:bg-surface-700/50 rounded-lg transition-colors"
              >
                <Pencil className="w-3.5 h-3.5" /> Edit
              </button>
              <button
                onClick={() => {
                  setShowMenu(false);
                  onDelete(todo.id);
                }}
                className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </motion.div>
          </>
        )}
      </div>
    </motion.div>
  );
};
