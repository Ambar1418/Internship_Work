import { useState, useEffect } from 'react';
import { LayoutList, CheckCircle2, AlertCircle, X, Sparkles, RefreshCw } from 'lucide-react';
import api from './api/axios';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [connectionError, setConnectionError] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Toast System Function
  const addToast = (message, type = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto delete toast after 3.5 seconds
    setTimeout(() => {
      removeToast(id);
    }, 3500);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Fetch Tasks from Backend
  const fetchTasks = async () => {
    setIsLoading(true);
    setConnectionError(null);
    try {
      const response = await api.get('/tasks');
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks from API:', error);
      setConnectionError(
        'Server Connection Failed: Ensure the backend is listening on http://127.0.0.1:5000 and MongoDB Atlas is connected.'
      );
      addToast('Cannot connect to API server.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // CRUD Operations
  const handleTaskAdded = async (newTaskData) => {
    try {
      const response = await api.post('/tasks', newTaskData);
      setTasks((prevTasks) => [response.data, ...prevTasks]);
      setConnectionError(null);
    } catch (error) {
      console.error('Error adding task:', error);
      throw error;
    }
  };

  const handleToggleStatus = async (id, completed) => {
    try {
      const response = await api.put(`/tasks/${id}`, { completed });
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task._id === id ? { ...task, completed: response.data.completed } : task
        )
      );
    } catch (error) {
      console.error('Error toggling task:', error);
      throw error;
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prevTasks) => prevTasks.filter((task) => task._id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
      throw error;
    }
  };

  // Math Statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="relative min-h-screen bg-zinc-950 pb-16 pt-8 sm:pt-16 px-4 md:px-6 select-none overflow-hidden">
      
      {/* BACKGROUND DECORATION BLOCKED BLOBS */}
      <div className="absolute top-[10%] left-[10%] w-[300px] h-[300px] rounded-full bg-purple-600/20 blur-[110px] pointer-events-none glow-blob-1"></div>
      <div className="absolute bottom-[20%] right-[10%] w-[350px] h-[350px] rounded-full bg-indigo-600/20 blur-[130px] pointer-events-none glow-blob-2"></div>
      <div className="absolute top-[40%] right-[20%] w-[250px] h-[250px] rounded-full bg-fuchsia-600/10 blur-[100px] pointer-events-none glow-blob-1"></div>

      {/* TOAST SYSTEM PORTAL CONTAINER */}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`toast-slide pointer-events-auto flex items-center justify-between gap-3 w-full rounded-2xl border p-4 backdrop-blur-xl shadow-xl transition-all duration-300 ${
              toast.type === 'error'
                ? 'bg-zinc-950/90 border-red-500/20 text-red-200 shadow-red-950/20'
                : 'bg-zinc-950/90 border-emerald-500/20 text-emerald-200 shadow-emerald-950/20'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {toast.type === 'error' ? (
                <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
              ) : (
                <CheckCircle2 className="h-5 w-5 text-emerald-400 flex-shrink-0" />
              )}
              <span className="text-sm font-semibold tracking-wide leading-snug">{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-zinc-400 hover:text-zinc-200 transition-colors p-1 rounded-lg hover:bg-zinc-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      {/* MAIN CONTAINER */}
      <div className="relative mx-auto max-w-2xl">
        
        {/* APP HEADER */}
        <header className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-6 glass-card-premium border-zinc-900 rounded-3xl p-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/20">
              <LayoutList className="h-8 w-8 animate-float" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-100 flex items-center gap-2 justify-center sm:justify-start">
                TaskFlow
                <Sparkles className="w-5 h-5 text-purple-400 animate-pulse" />
              </h1>
              <p className="text-sm text-zinc-400 mt-0.5">Premium Productivity Portal</p>
            </div>
          </div>

          {/* Quick Stats Banner */}
          {totalTasks > 0 && (
            <div className="flex items-center gap-4 bg-zinc-950/60 border border-zinc-900 px-5 py-3 rounded-2xl">
              <div className="text-right">
                <span className="block text-xs font-semibold text-zinc-500 uppercase tracking-widest">Progress</span>
                <span className="text-sm font-bold text-zinc-300">
                  {completedTasks} / {totalTasks} Completed
                </span>
              </div>
              {/* Circular Stats graphic */}
              <div className="relative flex items-center justify-center h-10 w-10">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="20"
                    cy="20"
                    r="16"
                    className="stroke-zinc-800 fill-none"
                    strokeWidth="4"
                  />
                  <circle
                    cx="20"
                    cy="20"
                    r="16"
                    className="stroke-purple-500 fill-none transition-all duration-500 ease-out"
                    strokeWidth="4"
                    strokeDasharray={`${2 * Math.PI * 16}`}
                    strokeDashoffset={`${2 * Math.PI * 16 * (1 - completionPercentage / 100)}`}
                  />
                </svg>
                <span className="absolute text-[9px] font-extrabold text-purple-400">{completionPercentage}%</span>
              </div>
            </div>
          )}
        </header>

        {/* CONNECTION GRACEFUL ERROR FALLBACK SCREEN */}
        {connectionError ? (
          <div className="glass-card-premium rounded-3xl p-8 border-red-500/20 text-center relative overflow-hidden select-none">
            <div className="absolute inset-0 bg-red-500/5 blur-[50px] pointer-events-none"></div>
            <div className="h-16 w-16 bg-red-950/30 border border-red-500/20 text-red-400 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-bounce">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-zinc-200 mb-2">Sync Error</h3>
            <p className="text-sm text-zinc-400 max-w-md mx-auto leading-relaxed mb-6">
              {connectionError}
            </p>
            <button
              onClick={fetchTasks}
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 border border-zinc-800 px-5 py-2.5 font-semibold text-zinc-200 transition-all hover:bg-zinc-800 hover:text-white active:scale-95 shadow-md shadow-black/40"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Retry Connection</span>
            </button>
          </div>
        ) : (
          <main className="space-y-6">
            
            {/* Form Component */}
            <TaskForm onTaskAdded={handleTaskAdded} addToast={addToast} />

            {/* Title Section */}
            <div className="flex items-center justify-between px-2">
              <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                <span>Task Backlog</span>
                {totalTasks > 0 && (
                  <span className="normal-case bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs px-2.5 py-0.5 rounded-full font-bold">
                    {totalTasks} total
                  </span>
                )}
              </h2>
              {totalTasks > 0 && (
                <button
                  onClick={fetchTasks}
                  className="text-zinc-500 hover:text-purple-400 p-1.5 rounded-lg hover:bg-zinc-900 transition-all duration-200"
                  title="Synchronize Database"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* List Component */}
            <TaskList
              tasks={tasks}
              onToggleStatus={handleToggleStatus}
              onDelete={handleDelete}
              isLoading={isLoading}
              addToast={addToast}
            />
          </main>
        )}

        {/* Footer Branding */}
        <footer className="mt-12 text-center text-[11px] font-medium text-zinc-600 tracking-wider">
          TASKFLOW WEB PORTAL v1.0.0 • POWERED BY MERN & MONGO ATLAS
        </footer>

      </div>
    </div>
  );
}
