import './Task.css';

function Task({ task, onMove, statuses }) {
    const currentIndex = statuses.indexOf(task.status);

    return (
        <div className="task-card">
            <p className="task-text">{task.text}</p>
            <div className="task-actions">
                <button
                    className="btn-move btn-left"
                    onClick={() => onMove(task.id, -1)}
                    disabled={currentIndex === 0}
                    title="Déplacer à gauche"
                >
                    ←
                </button>
                <button
                    className="btn-move btn-right"
                    onClick={() => onMove(task.id, 1)}
                    disabled={currentIndex === statuses.length - 1}
                    title="Déplacer à droite"
                >
                    →
                </button>
            </div>
        </div>
    );
}

export default Task;
