import { useState, useEffect, useCallback } from 'react';
import { api } from '../../../api/client';

export interface Project {
  id: string;
  title: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  _count: { todos: number };
  completedCount: number;
}

export const useProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { data } = await api.get('/projects');
      setProjects(data.data);
    } catch {
      setError('Failed to load projects');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const createProject = useCallback(async (title: string, description?: string) => {
    const { data } = await api.post('/projects', { title, description });
    setProjects((prev) => [{ ...data.data, _count: { todos: 0 }, completedCount: 0 }, ...prev]);
    return data.data;
  }, []);

  const updateProject = useCallback(async (id: string, title: string, description?: string) => {
    const { data } = await api.put(`/projects/${id}`, { title, description });
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...data.data } : p))
    );
    return data.data;
  }, []);

  const deleteProject = useCallback(async (id: string) => {
    await api.delete(`/projects/${id}`);
    setProjects((prev) => prev.filter((p) => p.id !== id));
  }, []);

  return { projects, isLoading, error, fetchProjects, createProject, updateProject, deleteProject };
};
