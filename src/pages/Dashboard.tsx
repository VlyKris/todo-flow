// TODO: THIS IS THE DEFAULT DASHBOARD PAGE THAT THE USER WILL SEE AFTER AUTHENTICATION. ADD MAIN FUNCTIONALITY HERE.
// This is the entry point for users who have just signed in

import { Protected } from "@/lib/protected-page";
import { useAuth } from "@/hooks/use-auth";
import { motion } from "framer-motion";
import { CheckCircle, Plus } from "lucide-react";
import { UserButton } from "@/components/auth/UserButton";
import { TodoStats } from "@/components/todos/TodoStats";
import { AddTodoForm } from "@/components/todos/AddTodoForm";
import { TodoList } from "@/components/todos/TodoList";
import { EditTodoDialog } from "@/components/todos/EditTodoDialog";
import { Doc } from "@/convex/_generated/dataModel";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { user } = useAuth();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Doc<"todos"> | null>(null);

  return (
    <Protected>
      <div className="min-h-screen bg-gradient-to-br from-background via-accent/10 to-background">
        {/* Header */}
        <motion.header
          className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-8 w-8 text-primary" />
                <div>
                  <h1 className="text-2xl font-bold tracking-tight">TodoFlow</h1>
                  <p className="text-sm text-muted-foreground">
                    Welcome back, {user?.name || "User"}!
                  </p>
                </div>
              </div>
              <UserButton />
            </div>
          </div>
        </motion.header>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* Stats */}
            <TodoStats />

            {/* Add Todo Button */}
            <div className="mb-8">
              {!showAddForm ? (
                <Button
                  onClick={() => setShowAddForm(true)}
                  size="lg"
                  className="w-full md:w-auto"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Add New Todo
                </Button>
              ) : (
                <div className="space-y-4">
                  <AddTodoForm onSuccess={() => setShowAddForm(false)} />
                  <Button
                    variant="outline"
                    onClick={() => setShowAddForm(false)}
                    className="w-full md:w-auto"
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </div>

            {/* Todo List */}
            <TodoList onEditTodo={setEditingTodo} />

            {/* Edit Todo Dialog */}
            <EditTodoDialog
              todo={editingTodo}
              open={!!editingTodo}
              onOpenChange={(open) => !open && setEditingTodo(null)}
            />
          </motion.div>
        </main>
      </div>
    </Protected>
  );
}