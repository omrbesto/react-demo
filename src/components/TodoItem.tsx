import type { Todo } from "../types/Todo"

interface TodoItemProps {
    task: Todo,
    onToggle: (id: number) => void,
    onDelete: (id: number) => void,
}

export const TodoItem = ({task, onToggle, onDelete} : TodoItemProps) => {
    return (
        <div>
            <span onClick={() => onToggle(task.id)} style={{textDecoration: task.completed ? "line-through" : "none", cursor: "pointer"}}>
                {task.text}
            </span>
            <button onClick={() => onDelete(task.id)}>Delete</button>
        </div>
    )
}