import { useState } from "react";
import type { Todo } from "../types/Todo";
import { TodoInput } from "./TodoInput";
import { TodoItem } from "./TodoItem";

export const TodoAdd = () => {
    const [tasks, setTasks] = useState<Todo[]>([
        { id: 1, text: "Sample Task", completed: false },
        { id: 2, text: "Another Task", completed: true },
    ]);

    const handleAddTodo = (text: string) => {
        const newTodo: Todo = {
            id: Date.now(),
            text,
            completed: false,
        };
        setTasks([...tasks, newTodo]);
    }

    const handleToggleTodo = (id: number) => {
        setTasks(tasks.map(todo => {
            return todo.id === id ? { ...todo, completed: !todo.completed } : todo
        }))
    }

    const handleDeleteTodo = (id: number) => {
        setTasks(tasks.filter(todo => todo.id !== id));
    }

    return (
        <div>
            <h2>Todo Add Component</h2>
            <TodoInput onAdd={handleAddTodo} />
            <div>
                {tasks.map(task => (
                    <TodoItem 
                        key={task.id} 
                        task={task} 
                        onToggle={handleToggleTodo} 
                        onDelete={handleDeleteTodo} 
                    />
                ))}
            </div>
        </div>
    )
}