import TaskCard from './TaskCard';
import { ClipboardList, Sparkles } from 'lucide-react';

export default function TaskList({ tasks, onToggleStatus, onDelete, isLoading, addToast }) {
  
  // Loading Skeletons
  if (isLoading && tasks.length === 0) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((n) => (
          <div 
            key={n} 
            className="glass-card-premium rounded-2xl p-5 flex items-start gap-4 relative overflow-hidden animate-pulse select-none"
          >
            {/* Pulsing Left Border Accent */}
            <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-zinc-800"></div>

            {/* Checkbox Placeholder */}
            <div className="h-6 w-6 rounded-full bg-zinc-800 flex-shrink-0 mt-0.5"></div>

            {/* Text Placeholders */}
            <div className="flex-1 space-y-2">
              <div className="h-5 bg-zinc-800 rounded w-1/3"></div>
              <div className="h-4 bg-zinc-800 rounded w-3/4"></div>
            </div>
            
            {/* Trash Placeholder */}
            <div className="h-9 w-9 bg-zinc-800 rounded-lg flex-shrink-0"></div>
          </div>
        ))}
      </div>
    );
  }

  // Beautiful Empty State
  if (tasks.length === 0) {
    return (
      <div className="glass-card-premium rounded-2xl p-12 text-center flex flex-col items-center justify-center relative overflow-hidden select-none border-dashed border border-zinc-800">
        {/* Soft violet backdrop radial glow in empty state */}
        <div className="absolute -inset-10 bg-purple-500/5 blur-[50px] pointer-events-none"></div>

        <div className="animate-float relative mb-4">
          <div className="h-16 w-16 bg-purple-950/40 border border-purple-500/25 text-purple-400 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-950/30">
            <ClipboardList className="w-8 h-8" />
          </div>
          <div className="absolute -top-1 -right-1 h-6 w-6 bg-indigo-950/80 border border-indigo-500/30 text-indigo-400 rounded-full flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
          </div>
        </div>

        <h3 className="text-xl font-bold text-zinc-200 mb-1.5 tracking-tight">Your agenda is clear</h3>
        <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
          No tasks recorded yet! Draft your goals above and watch your productivity soar.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onToggleStatus={onToggleStatus}
          onDelete={onDelete}
          addToast={addToast}
        />
      ))}
    </div>
  );
}
