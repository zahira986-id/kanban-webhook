import './WebhookLog.css';

const statusIcon = {
    pending: '⏳',
    success: '✅',
    error: '❌',
};

function WebhookLog({ logs }) {
    return (
        <div className="webhook-log">
            <h2>📋 Console Webhook</h2>
            {logs.length === 0 ? (
                <p className="log-empty">Aucun appel webhook pour l'instant. Déplacez une tâche !</p>
            ) : (
                <ul className="log-list">
                    {logs.map((log) => (
                        <li key={log.id} className={`log-entry log-${log.status}`}>
                            <div className="log-header">
                                <span className="log-icon">{statusIcon[log.status]}</span>
                                <span className="log-time">{log.timestamp}</span>
                                <span className="log-event">{log.payload.event}</span>
                            </div>
                            <div className="log-body">
                                <span className="log-task">📌 {log.payload.taskText}</span>
                                <span className="log-move">
                                    <em>{log.payload.fromStatus}</em> → <em>{log.payload.toStatus}</em>
                                </span>
                            </div>
                            {log.response && (
                                <div className="log-response">
                                    <strong>Réponse :</strong> {log.response}
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default WebhookLog;
