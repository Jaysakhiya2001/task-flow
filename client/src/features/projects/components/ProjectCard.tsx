import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FolderOpen, MoreVertical, Pencil, Trash2, CheckCircle2 } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { formatDate } from '../../../lib/utils';
import type { Project } from '../hooks/useProjects';

interface ProjectCardProps {
  project: Project;
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
  index: number;
}

export const ProjectCard = ({ project, onEdit, onDelete, index }: ProjectCardProps) => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const totalTodos = project._count.todos;
  const completedTodos = project.completedCount;
  const progress = totalTodos > 0 ? (completedTodos / totalTodos) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card hoverable onClick={() => navigate(`/projects/${project.id}`)}>
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center flex-shrink-0">
              <FolderOpen className="w-5 h-5 text-brand-400" />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-surface-100 truncate">{project.title}</h3>
              <p className="text-xs text-surface-500">{formatDate(project.createdAt)}</p>
            </div>
          </div>

          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(!showMenu);
              }}
              className="p-1.5 rounded-lg text-surface-500 hover:text-surface-300 hover:bg-surface-700/50 transition-colors"
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {showMenu && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute right-0 top-full mt-1 w-40 glass-card p-1.5 z-20"
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowMenu(false);
                      onEdit(project);
                    }}
                    className="flex items-center gap-2 w-full px-3 py-2 text-sm text-surface-300 hover:bg-surface-700/50 rounded-lg transition-colors"
                  >
                    <Pencil className="w-4 h-4" /> Edit
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowMenu(false);
                      onDelete(project.id);
                    }}
                    className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" /> Delete
                  </button>
                </motion.div>
              </>
            )}
          </div>
        </div>

        {project.description && (
          <p className="text-sm text-surface-400 mb-4 line-clamp-2">{project.description}</p>
        )}

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 text-surface-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {completedTodos}/{totalTodos} tasks
            </span>
            <span className="text-surface-500">{Math.round(progress)}%</span>
          </div>
          <div className="h-1.5 bg-surface-700/50 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, delay: index * 0.05 + 0.2 }}
              className="h-full bg-gradient-to-r from-brand-500 to-purple-500 rounded-full"
            />
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
