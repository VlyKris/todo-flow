import { api } from "@/convex/_generated/api";
import { Doc } from "@/convex/_generated/dataModel";
import { useQuery } from "convex/react";
import { motion, AnimatePresence } from "framer-motion";
import { TodoItem } from "./TodoItem";
import { Loader2, CheckCircle } from "lucide-react";

interface TodoListProps {
  onEditTodo?: (todo: Doc<"todos">) => void;
}

export function TodoList({ onEditTodo }: TodoListProps) {
  const todos = useQuery(api.todos.list);

  if (todos === undefined) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <motion.div
        className="text-center py-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <CheckCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-medium text-muted-foreground mb-2">
          No todos yet
        </h3>
        <p className="text-muted-foreground">
          Create your first todo to get started!
        </p>
      </motion.div>
    );
  }

  const pendingTodos = todos.filter(todo => !todo.completed);
  const completedTodos = todos.filter(todo => todo.completed);

  return (
    <div className="space-y-6">
      {/* Pending Todos */}
      {pendingTodos.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
            Pending ({pendingTodos.length})
          </h3>
          <div className="space-y-3">
            <AnimatePresence>
              {pendingTodos.map((todo) => (
                <TodoItem
                  key={todo._id}
                  todo={todo}
                  onEdit={onEditTodo}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Completed Todos */}
      {completedTodos.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Completed ({completedTodos.length})
          </h3>
          <div className="space-y-3">
            <AnimatePresence>
              {completedTodos.map((todo) => (
                <TodoItem
                  key={todo._id}
                  todo={todo}
                  onEdit={onEditTodo}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}
