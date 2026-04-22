import { useState } from 'react';
import { useProjects, type Project } from '../hooks/useProjects';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectForm } from '../components/ProjectForm';
import { ProjectCardSkeleton } from '../../../components/ui/Skeleton';
import { EmptyState } from '../../../components/ui/EmptyState';
import { Button } from '../../../components/ui/Button';
import { Plus, FolderOpen, Search } from 'lucide-react';
import { motion } from 'framer-motion';

export const ProjectsPage = () => {
  const { projects, isLoading, createProject, updateProject, deleteProject } = useProjects();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this project? All todos will be lost.')) {
      await deleteProject(id);
    }
  };

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
      >
        <div>
          <h1 className="text-2xl font-bold text-surface-100">Projects</h1>
          <p className="text-surface-400 text-sm mt-1">
            {projects.length} project{projects.length !== 1 ? 's' : ''}
          </p>
        </div>
        <Button onClick={() => setShowCreateForm(true)}>
          <Plus className="w-4 h-4" /> New Project
        </Button>
      </motion.div>

      {projects.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-500" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-11"
            />
          </div>
        </motion.div>
      )}

      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <ProjectCardSkeleton key={i} />
          ))}
        </div>
      )}

      {!isLoading && projects.length === 0 && (
        <EmptyState
          icon={<FolderOpen className="w-8 h-8" />}
          title="No projects yet"
          description="Create your first project to start organizing your tasks and boost your productivity."
          action={
            <Button onClick={() => setShowCreateForm(true)}>
              <Plus className="w-4 h-4" /> Create Your First Project
            </Button>
          }
        />
      )}

      {!isLoading && projects.length > 0 && filteredProjects.length === 0 && (
        <EmptyState
          icon={<Search className="w-8 h-8" />}
          title="No results found"
          description={`No projects matching "${searchQuery}". Try a different search term.`}
        />
      )}

      {!isLoading && filteredProjects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onEdit={setEditingProject}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <ProjectForm
        isOpen={showCreateForm}
        onClose={() => setShowCreateForm(false)}
        onSubmit={async (title, description) => {
          await createProject(title, description);
        }}
        mode="create"
      />

      {editingProject && (
        <ProjectForm
          isOpen={true}
          onClose={() => setEditingProject(null)}
          onSubmit={async (title, description) => {
            await updateProject(editingProject.id, title, description);
            setEditingProject(null);
          }}
          initialTitle={editingProject.title}
          initialDescription={editingProject.description || ''}
          mode="edit"
        />
      )}
    </div>
  );
};
