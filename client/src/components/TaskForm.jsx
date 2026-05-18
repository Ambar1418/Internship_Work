import { useState } from 'react';
import { PlusCircle, Loader2 } from 'lucide-react';

export default function TaskForm({ onTaskAdded, addToast }) {
  const [taskName, setTaskName] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationError, setValidationError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const trimmedName = taskName.trim();
    if (!trimmedName) {
      setValidationError('Task Name is required.');
      addToast('Please enter a task name!', 'error');
      return;
    }

    setIsSubmitting(true);
    setValidationError('');
    
    try {
      await onTaskAdded({
        taskName: trimmedName,
        description: description.trim(),
      });
      
      // Clear inputs
      setTaskName('');
      setDescription('');
      addToast('Task added successfully!', 'success');
    } catch (error) {
      console.error('Error in TaskForm handleSubmit:', error);
      addToast(error.response?.data?.message || 'Failed to add task.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="glass-card-premium rounded-2xl p-6 mb-8 relative overflow-hidden">
      {/* Decorative Top Accent Glow */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 to-indigo-500"></div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <h3 className="text-lg font-semibold text-zinc-100 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse"></span>
          Create New Task
        </h3>

        {/* Task Name Field */}
        <div>
          <label htmlFor="taskName" className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-1.5">
            Task Title <span className="text-purple-400">*</span>
          </label>
          <input
            id="taskName"
            type="text"
            value={taskName}
            onChange={(e) => {
              setTaskName(e.target.value);
              if (validationError) setValidationError('');
            }}
            placeholder="e.g. Design app hero section..."
            className={`w-full rounded-xl px-4 py-3 bg-zinc-950/40 border text-zinc-100 placeholder-zinc-500 outline-none transition-all duration-200 focus:bg-zinc-950/70 ${
              validationError 
                ? 'border-red-500/50 focus:border-red-500 focus:ring-4 focus:ring-red-500/10' 
                : 'border-zinc-800 focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10'
            }`}
            disabled={isSubmitting}
          />
          {validationError && (
            <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
              <span>⚠️</span> {validationError}
            </p>
          )}
        </div>

        {/* Description Field */}
        <div>
          <label htmlFor="description" className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-1.5">
            Description <span className="text-zinc-500">(Optional)</span>
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Provide context, links, or notes..."
            rows={2}
            className="w-full rounded-xl px-4 py-3 bg-zinc-950/40 border border-zinc-800 text-zinc-100 placeholder-zinc-500 outline-none transition-all duration-200 focus:border-purple-500 focus:bg-zinc-950/70 focus:ring-4 focus:ring-purple-500/10 resize-none"
            disabled={isSubmitting}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full relative group overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-purple-950/20 transition-all duration-200 hover:shadow-purple-500/15 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-75 disabled:pointer-events-none mt-2"
        >
          {/* Shine effect on hover */}
          <div className="absolute inset-0 bg-white/10 translate-y-full skew-y-12 transition-transform duration-500 group-hover:translate-y-0"></div>

          <div className="relative flex items-center justify-center gap-2">
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Publishing Task...</span>
              </>
            ) : (
              <>
                <PlusCircle className="h-5 w-5 transition-transform duration-200 group-hover:rotate-90" />
                <span>Add Task</span>
              </>
            )}
          </div>
        </button>
      </form>
    </div>
  );
}
