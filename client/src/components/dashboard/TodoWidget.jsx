import { CheckCircle2, Circle, Plus, Trash2, BookOpen } from "lucide-react";
import { useState, useRef } from "react";
import confetti from "canvas-confetti";

const TodoWidget = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: "Complete Chapter 5 review", completed: true, reflection: "Harder than expected, need to review again." },
    { id: 2, text: "Practice calculus problems", completed: false, reflection: "" },
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [newTodoText, setNewTodoText] = useState("");
  
  const [verifyingId, setVerifyingId] = useState(null); 
  const [reflectionText, setReflectionText] = useState("");

  const handleItemClick = (todo) => {
    if (todo.completed) {
      toggleStatus(todo.id, false, "");
    } else {
      setVerifyingId(todo.id);
      setReflectionText("");
    }
  };

  const confirmCompletion = (id) => {
    if (!reflectionText.trim()) return; 
    
    toggleStatus(id, true, reflectionText);
    setVerifyingId(null);
    setReflectionText("");
    triggerConfetti();
  };

  const toggleStatus = (id, status, reflection) => {
    setTodos(todos.map(t => 
      t.id === id ? { ...t, completed: status, reflection: reflection } : t
    ));
  };

  const deleteTodo = (id, e) => {
    e.stopPropagation();
    setTodos(todos.filter(t => t.id !== id));
  };

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!newTodoText.trim()) return;
    setTodos([...todos, {
      id: Date.now(),
      text: newTodoText,
      completed: false,
      reflection: ""
    }]);
    setNewTodoText("");
    setIsAdding(false);
  };

  const triggerConfetti = () => {
    confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
  };

  const completedCount = todos.filter(t => t.completed).length;
  const progress = todos.length > 0 ? (completedCount / todos.length) * 100 : 0;

  return (
    <div className="card-glass p-4 h-full flex flex-col animate-fade-in" style={{ animationDelay: "0.6s" }}>      
      <div className="flex items-center justify-between mb-3">
        <h3 className="widget-title text-foreground text-base flex items-center gap-2">
          Study Tasks
        </h3>
        <span className="text-xs font-medium text-muted-foreground bg-muted/50 px-2 py-1 rounded-md">
          {completedCount} / {todos.length} Done
        </span>
      </div>

      <div className="mb-4">
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary rounded-full transition-all duration-500" 
            style={{ width: `${progress}%` }} 
          />
        </div>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto pr-1 custom-scrollbar">
        {todos.map(todo => (
          <div key={todo.id} className="relative">
            
            {verifyingId === todo.id ? (
              <div className="bg-muted/40 p-3 rounded-lg border border-primary/30 animate-in zoom-in-95 shadow-sm">
                <p className="text-xs font-semibold mb-2 text-foreground">Task Reflection:</p>
                <input
                  autoFocus
                  type="text"
                  placeholder="What was the key takeaway?"
                  className="w-full text-xs p-2 rounded bg-background border border-border focus:border-primary outline-none mb-2 text-foreground"
                  value={reflectionText}
                  onChange={(e) => setReflectionText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && confirmCompletion(todo.id)}
                />
                <div className="flex gap-2 justify-end">
                  <button 
                    onClick={() => setVerifyingId(null)} 
                    className="text-[10px] px-2 py-1 text-muted-foreground hover:bg-muted rounded transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={() => confirmCompletion(todo.id)} 
                    disabled={!reflectionText.trim()}
                    className="text-[10px] bg-primary text-primary-foreground px-3 py-1 rounded shadow-sm hover:opacity-90 disabled:opacity-50 transition-all font-medium"
                  >
                    Mark Complete
                  </button>
                </div>
              </div>
            ) : (
              
              <div
                onClick={() => handleItemClick(todo)}
                className={`group w-full flex flex-col gap-1 p-2.5 rounded-lg transition-all cursor-pointer border ${
                  todo.completed 
                    ? "bg-muted/20 border-transparent" 
                    : "bg-card border-border/50 hover:border-primary/30 hover:shadow-sm"
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Icon */}
                  <div className={todo.completed ? "text-green-500" : "text-muted-foreground group-hover:text-primary"}>
                    {todo.completed ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                  </div>
                  
                  {/* Text */}
                  <span className={`flex-1 text-sm select-none transition-colors ${
                    todo.completed ? "text-muted-foreground/60 line-through" : "text-foreground font-medium"
                  }`}>
                    {todo.text}
                  </span>

                  {/* Delete Button */}
                  <button 
                    onClick={(e) => deleteTodo(todo.id, e)} 
                    className="opacity-0 group-hover:opacity-100 p-1 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* SHOW REFLECTION (The "Why") */}
                {todo.completed && todo.reflection && (
                  <div className="ml-8 mt-1 flex items-start gap-1.5 text-[11px] text-muted-foreground italic border-l-2 border-primary/20 pl-2">
                    <span>"{todo.reflection}"</span>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
        
        {/* ADD NEW FORM */}
        {isAdding && (
           <form onSubmit={handleAddTodo} className="flex items-center gap-2 p-1 animate-in fade-in slide-in-from-bottom-1">
              <input
                 autoFocus
                 className="flex-1 bg-background border border-primary/50 rounded-md text-sm px-3 py-2 outline-none text-foreground placeholder:text-muted-foreground/50 shadow-sm"
                 placeholder="New study task..."
                 value={newTodoText}
                 onChange={(e) => setNewTodoText(e.target.value)}
                 onBlur={() => !newTodoText && setIsAdding(false)}
              />
              <button type="submit" className="text-primary hover:bg-primary/10 p-2 rounded">
                  <Plus className="w-4 h-4" />
              </button>
           </form>
        )}
      </div>

      {!isAdding && (
        <button 
          onClick={() => setIsAdding(true)} 
          className="mt-3 py-2 border border-dashed border-border rounded-lg text-xs font-medium text-muted-foreground hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-3.5 h-3.5" /> 
          Add Task
        </button>
      )}
    </div>
  );
};

export default TodoWidget;