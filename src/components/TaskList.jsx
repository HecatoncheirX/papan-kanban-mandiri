import { useState } from 'react'

const FILTER_OPTIONS = ['Semua', 'Aktif', 'Selesai']

const EMPTY_MESSAGES = {
  Semua: 'Belum ada tugas. Tambahkan tugas baru di atas.',
  Aktif: 'Tidak ada tugas aktif saat ini.',
  Selesai: 'Belum ada tugas yang selesai.',
}

function TaskList({ tasks = [], onToggleTask, onDeleteTask }) {
  const [filter, setFilter] = useState('Semua')

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'Aktif') return !task.completed
    if (filter === 'Selesai') return task.completed
    return true
  })

  return (
    <section className="kartu">
      <h2>Daftar Tugas ({filteredTasks.length})</h2>

      <div className="baris" role="group" aria-label="Filter status tugas">
        {FILTER_OPTIONS.map((option) => (
          <button
            key={option}
            type="button"
            className={`tombol-filter${filter === option ? ' aktif' : ''}`}
            onClick={() => setFilter(option)}
            aria-pressed={filter === option}
          >
            {option}
          </button>
        ))}
      </div>

      {filteredTasks.length === 0 ? (
        <p className="kosong">{EMPTY_MESSAGES[filter]}</p>
      ) : (
        <ul className="daftar-tugas">
          {filteredTasks.map((task) => (
            <li key={task.id} className="item-tugas">
              <input
                id={`task-${task.id}`}
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask?.(task.id)}
              />
              <label
                htmlFor={`task-${task.id}`}
                className={`judul-tugas${task.completed ? ' selesai' : ''}`}
              >
                {task.title}
              </label>
              <span className={`badge badge-${task.priority}`}>
                {task.priority}
              </span>
              <button
                type="button"
                className="tombol-hapus"
                onClick={() => onDeleteTask?.(task.id)}
                aria-label={`Hapus ${task.title}`}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default TaskList

