import { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';
import { COLLECTIONS } from '../firebase/collections';
import { useAuth } from '../context/AuthContext';
import { useCollection } from '../hooks/useCollection';
import { addEvent, addTask, deleteTask, updateTask } from '../services/firestore';
import { triggerTaskAutomation } from '../services/automation';

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export default function TasksPage() {
  const { user } = useAuth();
  const { items: tasks } = useCollection(COLLECTIONS.TASKS, user?.uid);
  const [loading, setLoading] = useState(false);
  const [taskMessage, setTaskMessage] = useState('');

  async function handleTaskCreate(form) {
    setLoading(true);
    setTaskMessage('');
    // The UI writes immediately for snappy feedback, then n8n handles reminders and calendar sync.
    const payload = {
      userId: user.uid,
      title: form.title,
      deadline: new Date(form.deadline).toISOString(),
      status: 'pending',
      userEmail: user.email,
      userName: user.displayName || user.email,
    };

    try {
      const docRef = await addTask(payload);

      // Keep task creation fast even if calendar sync or automation is slow.
      void Promise.race([
        addEvent({
          userId: user.uid,
          title: form.title,
          datetime: payload.deadline,
          sourceTaskId: docRef.id,
          source: 'task',
        }),
        delay(2500),
      ]).catch((error) => {
        console.error('CampusFlow event mirror failed:', error);
      });

      void triggerTaskAutomation({ ...payload, taskId: docRef.id })
        .then((result) => {
          if (result?.reason === 'invalid-task-webhook') {
            setTaskMessage(result.message);
            return;
          }

          if (result?.skipped) {
            setTaskMessage('Task added successfully. Add the correct n8n task webhook to enable Telegram notifications.');
            return;
          }

          setTaskMessage('Task added successfully. Telegram notification should come through n8n.');
        })
        .catch((error) => {
          console.error('CampusFlow task automation failed:', error);
          setTaskMessage('Task added, but n8n automation failed. Check your webhook workflow.');
        });
    } catch (error) {
      console.error('CampusFlow task creation failed:', error);
      setTaskMessage(error.message || 'Task could not be added.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Tasks"
        title="Track every assignment with a live deadline"
        description="Tasks created here are stored in Firestore, can trigger WhatsApp confirmations, and can create matching Google Calendar events via n8n."
      />

      <TaskForm onSubmit={handleTaskCreate} loading={loading} />
      {taskMessage ? <p className="mt-4 text-sm text-slate-300">{taskMessage}</p> : null}

      <div className="mt-6 space-y-4">
        {tasks.length ? (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onComplete={(item) => updateTask(item.id, { status: 'completed' })}
              onDelete={deleteTask}
            />
          ))
        ) : (
          <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-8 text-sm text-slate-500">
            No tasks yet. Try adding one like "Assignment report" with a deadline.
          </div>
        )}
      </div>
    </div>
  );
}
