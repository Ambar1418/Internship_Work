import { useState } from 'react';
import { Trash2, Loader2, Calendar } from 'lucide-react';

export default function TaskCard({ task, onToggleStatus, onDelete, addToast }) {
  const [isToggling, setIsToggling] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleToggle = async () => {
    if (isToggling || isDeleting) return;
    setIsToggling(true);
    try {
      await onToggleStatus(task._id, !task.completed);
      addToast(
        task.completed ? 'Task marked as incomplete.' : 'Excellent work! Task completed!', 
        'success'
      );
    } catch (error) {
      console.error('Error in TaskCard handleToggle:', error);
      addToast('Failed to update task status.', 'error');
    } finally {
      setIsToggling(false);
    }
  };

  const handleDelete = async () => {
    if (isToggling || isDeleting) return;
    setIsDeleting(true);
    try {
      await onDelete(task._id);
      addToast('Task deleted permanently.', 'success');
    } catch (error) {
      console.error('Error in TaskCard handleDelete:', error);
      addToast('Failed to delete task.', 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  // Human-readable date parsing
  const formatDate = (dateString) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch (e) {
      return '';
    }
  };

  return (
    <div
      className={`glass-card-premium group relative flex items-start gap-4 rounded-2xl p-5 overflow-hidden transition-all duration-300 ${
        task.completed 
          ? 'bg-zinc-950/20 border-zinc-900/60 shadow-none hover:shadow-none hover:translate-y-0 opacity-60' 
          : 'hover:-translate-y-0.5'
      }`}
    >
      {/* Dynamic Colored Left Accent Border */}
      <div 
        className={`absolute left-0 top-0 bottom-0 w-[4px] transition-all duration-300 ${
          task.completed 
            ? 'bg-zinc-800' 
            : 'bg-gradient-to-b from-purple-500 to-indigo-500'
        }`}
      ></div>

      {/* Premium Checkbox Toggle */}
      <button
        onClick={handleToggle}
        disabled={isToggling || isDeleting}
        className="mt-0.5 flex-shrink-0 focus:outline-none disabled:cursor-not-allowed group/check"
        title={task.completed ? "Mark Incomplete" : "Mark Complete"}
      >
        <div className="relative h-6 w-6 flex items-center justify-center">
          {isToggling ? (
            <Loader2 className="h-5 w-5 animate-spin text-purple-400" />
          ) : task.completed ? (
            // Completed animated state
            <div className="h-5 w-5 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-purple-500/25 scale-100 transition-all duration-200 hover:scale-105">
              <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          ) : (
            // Idle hoverable circle
            <div className="h-5 w-5 rounded-full border border-zinc-600 bg-zinc-950/50 transition-all duration-200 group-hover/check:border-purple-400 group-hover/check:scale-105"></div>
          )}
        </div>
      </button>

      {/* Task Content */}
      <div className="flex-1 min-w-0">
        <h3
          className={`text-[16px] font-semibold text-zinc-100 transition-all duration-300 break-words ${
            task.completed 
              ? 'line-through text-zinc-500 decoration-purple-500/40 strike-line' 
              : ''
          }`}
        >
          {task.taskName}
        </h3>
        
        {task.description && (
          <p
            className={`mt-1.5 text-sm leading-relaxed text-zinc-400 break-words ${
              task.completed 
                ? 'line-through text-zinc-600 decoration-transparent' 
                : ''
            }`}
          >
            {task.description}
          </p>
        )}

        {/* Timestamp */}
        <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-zinc-500">
          <Calendar className="w-3 h-3" />
          <span>{formatDate(task.createdAt)}</span>
        </div>
      </div>

      {/* Premium Delete Button */}
      <button
        onClick={handleDelete}
        disabled={isToggling || isDeleting}
        className="flex-shrink-0 p-2 text-zinc-500 md:opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-200 hover:bg-red-500/10 hover:text-red-400 rounded-lg outline-none disabled:opacity-30 disabled:cursor-not-allowed group/trash"
        title="Delete task"
      >
        {isDeleting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Trash2 className="h-4 w-4 transition-transform duration-200 group-hover/trash:scale-110" />
        )}
      </button>
    </div>
  );
}
