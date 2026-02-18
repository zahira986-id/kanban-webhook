import { useState } from 'react';
import './AddTaskForm.css';

function AddTaskForm({ onAdd }) {
    const [value, setValue] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmed = value.trim();
        if (!trimmed) return;
        onAdd(trimmed);
        setValue('');
    };

    return (
        <form className="add-task-form" onSubmit={handleSubmit}>
            <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Nouvelle tâche..."
                className="add-task-input"
            />
            <button type="submit" className="add-task-btn">
                ＋ Ajouter
            </button>
        </form>
    );
}

export default AddTaskForm;
