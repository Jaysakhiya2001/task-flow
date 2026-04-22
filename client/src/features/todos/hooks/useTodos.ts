import { useState, useEffect, useCallback } from 'react';
import { api } from '../../../api/client';

export interface Todo {
  id: string;
  title: string;
  description: string | null;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
  projectId: string;
}

export interface ProjectDetail {
  id: string;
  title: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  todos: Todo[];
}

export const useTodos = (projectId: string) => {
  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProject = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { data } = await api.get(`/projects/${projectId}`);
      setProject(data.data);
    } catch {
      setError('Failed to load project');
    } finally {
      setIsLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    fetchProject();
  }, [fetchProject]);

  const addTodo = useCallback(async (title: string, description?: string) => {
    const { data } = await api.post(`/todos/projects/${projectId}/todos`, { title, description });
    setProject((prev) =>
      prev ? { ...prev, todos: [data.data, ...prev.todos] } : prev
    );
    return data.data;
  }, [projectId]);

  const updateTodo = useCallback(async (id: string, title: string, description?: string) => {
    const { data } = await api.put(`/todos/${id}`, { title, description });
    setProject((prev) =>
      prev
        ? { ...prev, todos: prev.todos.map((t) => (t.id === id ? { ...t, ...data.data } : t)) }
        : prev
    );
  }, []);

  const toggleTodo = useCallback(async (id: string) => {
    // Optimistic update
    setProject((prev) =>
      prev
        ? { ...prev, todos: prev.todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)) }
        : prev
    );

    try {
      await api.patch(`/todos/${id}/toggle`);
    } catch {
      // Revert on failure
      setProject((prev) =>
        prev
          ? { ...prev, todos: prev.todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)) }
          : prev
      );
    }
  }, []);

  const deleteTodo = useCallback(async (id: string) => {
    setProject((prev) =>
      prev ? { ...prev, todos: prev.todos.filter((t) => t.id !== id) } : prev
    );
    await api.delete(`/todos/${id}`);
  }, []);

  return { project, isLoading, error, addTodo, updateTodo, toggleTodo, deleteTodo, fetchProject };
};
