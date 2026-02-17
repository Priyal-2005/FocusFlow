import './TaskCard.css';

function TaskCard({ task, onToggleComplete, onDelete }) {
    return (
        <div className={`task-card ${task.completed ? 'completed' : ''}`}>
            <div className="task-content">
                <button
                    className="task-checkbox"
                    onClick={() => onToggleComplete(task.id)}
                    aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
                >
                    {task.completed ? '✓' : ''}
                </button>
                <div className="task-details">
                    <p className="task-title">{task.title}</p>
                    {task.description && (
                        <p className="task-description">{task.description}</p>
                    )}
                </div>
            </div>
            <button
                className="task-delete"
                onClick={() => onDelete(task.id)}
                aria-label="Delete task"
            >
                🗑️
            </button>
        </div>
    );
}

export default TaskCard;
