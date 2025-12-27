import { useEffect, useState } from "react";
import type { Todo } from "../types/Todo";
import { TodoInput } from "./TodoInput";
import { TodoItem } from "./TodoItem";

export const TodoList = () => {
    const [todos, setTodos] = useState<Todo[]>(
        () => {
            const savedTodos = localStorage.getItem("todos-list");
            if (savedTodos) {
                return JSON.parse(savedTodos);
            } else {
                return [];
            }
        }
    );

    useEffect(() => {
        localStorage.setItem("todos-list", JSON.stringify(todos));
    }, [todos]);

    const handleAddTodo = (text: string) => {
        const newTodo: Todo = {
            id: Date.now(),
            text,
            completed: false,
        };
        setTodos([...todos, newTodo]);
    }

    const handleToggleTodo = (id: number) => {
        setTodos(todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    }

    const handleDeleteTodo = (id: number) => {
        setTodos(todos.filter(todo => todo.id !== id));
    }

    return (
        <div>
            <h2>Todo List</h2>  
            <TodoInput onAdd={handleAddTodo} />
            <div>
                {todos.map(todo => (
                    <TodoItem
                        key={todo.id}
                        task={todo}
                        onToggle={handleToggleTodo}
                        onDelete={handleDeleteTodo}
                    />
                ))}
            </div>
        </div>
    );
}