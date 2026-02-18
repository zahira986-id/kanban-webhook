import { useState } from 'react';
import Column from './components/Column';
import AddTaskForm from './components/AddTaskForm';
import WebhookLog from './components/WebhookLog';
import './App.css';

const STATUSES = ['À faire', 'En cours', 'Terminé'];

const WEBHOOK_URL = 'https://webhook.site/1c85d15b-1c95-4e6e-bef9-9b726ebf37b1'; // 🔁 Remplacez par votre URL webhook.site

const initialTasks = [
  { id: '1', text: 'Configurer le projet React', status: 'À faire' },
  { id: '2', text: 'Créer les composants Kanban', status: 'En cours' },
  { id: '3', text: 'Intégrer le webhook', status: 'En cours' },
  { id: '4', text: 'Déployer l\'application', status: 'Terminé' },
];

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [logs, setLogs] = useState([]);
  const [webhookUrl, setWebhookUrl] = useState(WEBHOOK_URL);

  const addLog = (entry) => {
    setLogs((prev) => [entry, ...prev]);
  };

  const sendWebhook = async (task, fromStatus, toStatus) => {
    const payload = {
      event: 'task_moved',
      taskId: task.id,
      taskText: task.text,
      fromStatus,
      toStatus,
      timestamp: new Date().toISOString(),
    };

    const logEntry = {
      id: Date.now(),
      timestamp: new Date().toLocaleTimeString(),
      payload,
      status: 'pending',
      response: null,
    };

    addLog(logEntry);

    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const responseText = await res.text();
      setLogs((prev) =>
        prev.map((l) =>
          l.id === logEntry.id
            ? { ...l, status: res.ok ? 'success' : 'error', response: `HTTP ${res.status} — ${responseText || '(empty)'}` }
            : l
        )
      );
    } catch (err) {
      setLogs((prev) =>
        prev.map((l) =>
          l.id === logEntry.id
            ? { ...l, status: 'error', response: `Erreur réseau : ${err.message}` }
            : l
        )
      );
    }
  };

  const moveTask = (taskId, direction) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        const currentIndex = STATUSES.indexOf(task.status);
        const newIndex = currentIndex + direction;
        if (newIndex < 0 || newIndex >= STATUSES.length) return task;
        const newStatus = STATUSES[newIndex];
        sendWebhook(task, task.status, newStatus);
        return { ...task, status: newStatus };
      })
    );
  };

  const addTask = (text) => {
    const newTask = {
      id: Date.now().toString(),
      text,
      status: 'À faire',
    };
    setTasks((prev) => [...prev, newTask]);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🗂️ Kanban Webhook</h1>
        <div className="webhook-config">
          <label>🔗 URL Webhook :</label>
          <input
            type="text"
            value={webhookUrl}
            onChange={(e) => setWebhookUrl(e.target.value)}
            placeholder="https://webhook.site/votre-id"
          />
        </div>
      </header>

      <AddTaskForm onAdd={addTask} />

      <div className="board">
        {STATUSES.map((status) => (
          <Column
            key={status}
            title={status}
            tasks={tasks.filter((t) => t.status === status)}
            onMove={moveTask}
            statuses={STATUSES}
          />
        ))}
      </div>

      <WebhookLog logs={logs} />
    </div>
  );
}

export default App;
