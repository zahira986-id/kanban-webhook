import Task from './Task';
import './Column.css';

function Column({ title, tasks, onMove, statuses }) {
    const colorMap = {
        'À faire': 'col-todo',
        'En cours': 'col-inprogress',
        'Terminé': 'col-done',
    };

    return (
        <div className={`column ${colorMap[title] || ''}`}>
            <div className="column-header">
                <h2>{title}</h2>
                <span className="task-count">{tasks.length}</span>
            </div>
            <div className="task-list">
                {tasks.length === 0 ? (
                    <p className="empty-col">Aucune tâche</p>
                ) : (
                    tasks.map((task) => (
                        <Task
                            key={task.id}
                            task={task}
                            onMove={onMove}
                            statuses={statuses}
                        />
                    ))
                )}
            </div>
        </div>
    );
}

export default Column;
