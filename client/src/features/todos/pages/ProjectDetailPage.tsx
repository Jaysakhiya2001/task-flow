import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTodos, type Todo } from '../hooks/useTodos';
import { TodoItem } from '../components/TodoItem';
import { TodoForm } from '../components/TodoForm';
import { TodoItemSkeleton } from '../../../components/ui/Skeleton';
import { EmptyState } from '../../../components/ui/EmptyState';
import { Button } from '../../../components/ui/Button';
import { Plus, ArrowLeft, CheckCircle2, ListTodo, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type FilterType = 'all' | 'active' | 'completed';

export const ProjectDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { project, isLoading, addTodo, updateTodo, toggleTodo, deleteTodo } = useTodos(id!);
  const [showTodoForm, setShowTodoForm] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [filter, setFilter] = useState<FilterType>('all');

  const todos = project?.todos || [];
  const completedCount = todos.filter((t) => t.completed).length;
  const activeCount = todos.length - completedCount;

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const filters: { key: FilterType; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: todos.length },
    { key: 'active', label: 'Active', count: activeCount },
    { key: 'completed', label: 'Done', count: completedCount },
  ];

  if (isLoading) {
    return (
      <div>
        <div className="flex items-center gap-3 mb-8">
          <div className="skeleton h-10 w-10 rounded-xl" />
          <div className="space-y-2">
            <div className="skeleton h-6 w-48" />
            <div className="skeleton h-4 w-32" />
          </div>
        </div>
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <TodoItemSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <EmptyState
        icon={<ListTodo className="w-8 h-8" />}
        title="Project not found"
        description="This project doesn't exist or you don't have access to it."
        action={
          <Button onClick={() => navigate('/projects')}>
            <ArrowLeft className="w-4 h-4" /> Back to Projects
          </Button>
        }
      />
    );
  }

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <button
          onClick={() => navigate('/projects')}
          className="flex items-center gap-2 text-sm text-surface-400 hover:text-surface-200 transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </button>

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-surface-100">{project.title}</h1>
            {project.description && (
              <p className="text-surface-400 text-sm mt-1">{project.description}</p>
            )}
          </div>
          <Button onClick={() => setShowTodoForm(true)} className="flex-shrink-0">
            <Plus className="w-4 h-4" /> Add Todo
          </Button>
        </div>

        {todos.length > 0 && (
          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center gap-1.5 text-sm text-surface-400">
              <ListTodo className="w-4 h-4" />
              <span>{todos.length} total</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-green-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>{completedCount} done</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-amber-400">
              <Clock className="w-4 h-4" />
              <span>{activeCount} pending</span>
            </div>
          </div>
        )}
      </motion.div>

      {todos.length > 0 && (
        <div className="flex gap-2 mb-6">
          {filters.map(({ key, label, count }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                filter === key
                  ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20'
                  : 'text-surface-400 hover:text-surface-200 hover:bg-surface-800/50'
              }`}
            >
              {label} ({count})
            </button>
          ))}
        </div>
      )}

      {todos.length === 0 && (
        <EmptyState
          icon={<ListTodo className="w-8 h-8" />}
          title="No todos yet"
          description="Add your first task to get started on this project."
          action={
            <Button onClick={() => setShowTodoForm(true)}>
              <Plus className="w-4 h-4" /> Add Your First Todo
            </Button>
          }
        />
      )}

      {todos.length > 0 && filteredTodos.length === 0 && (
        <EmptyState
          icon={<CheckCircle2 className="w-8 h-8" />}
          title={filter === 'active' ? 'All caught up!' : 'No completed tasks'}
          description={
            filter === 'active'
              ? 'You have completed all your tasks. Great job!'
              : 'Complete some tasks to see them here.'
          }
        />
      )}

      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {filteredTodos.map((todo, index) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              index={index}
              onToggle={toggleTodo}
              onEdit={setEditingTodo}
              onDelete={deleteTodo}
            />
          ))}
        </AnimatePresence>
      </div>

      <TodoForm
        isOpen={showTodoForm}
        onClose={() => setShowTodoForm(false)}
        onSubmit={async (title, description) => {
          await addTodo(title, description);
        }}
        mode="create"
      />

      {editingTodo && (
        <TodoForm
          isOpen={true}
          onClose={() => setEditingTodo(null)}
          onSubmit={async (title, description) => {
            await updateTodo(editingTodo.id, title, description);
            setEditingTodo(null);
          }}
          initialTitle={editingTodo.title}
          initialDescription={editingTodo.description || ''}
          mode="edit"
        />
      )}
    </div>
  );
};
