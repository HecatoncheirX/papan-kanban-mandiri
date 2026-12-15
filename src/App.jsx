import { useEffect, useState } from 'react'
import './App.css'
import TaskForm from './components/TaskForm'

const STORAGE_KEY = 'kanban-mandiri-tasks'

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return []
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function App() {
  const [tasks, setTasks] = useState(loadTasks)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      // Abaikan error penyimpanan jika localStorage diblokir
    }
  }, [tasks])

  const handleAddTask = (newTask) => {
    setTasks((prevTasks) => [...prevTasks, newTask])
  }

  return (
    <main className="wadah">
      <h1>Papan Kanban Tugas Mandiri</h1>

      <TaskForm onAddTask={handleAddTask} />

      <section className="kartu">
        <h2>Daftar Tugas ({tasks.length})</h2>
        {tasks.length === 0 ? (
          <p className="kosong">Belum ada tugas tersimpan.</p>
        ) : (
          <ul className="daftar-tugas">
            {tasks.map((task) => (
              <li key={task.id} className="item-tugas">
                <span className={`judul-tugas${task.completed ? ' selesai' : ''}`}>
                  {task.title}
                </span>
                <span className={`badge badge-${task.priority}`}>
                  {task.priority}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default App
