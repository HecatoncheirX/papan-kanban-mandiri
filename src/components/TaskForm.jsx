import { useState } from 'react'

const MAX_TITLE_LENGTH = 60

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('Sedang')

  const trimmedTitle = title.trim()
  const isEmpty = trimmedTitle.length === 0
  const isTooLong = title.length > MAX_TITLE_LENGTH
  const isDisabled = isEmpty || isTooLong

  const handleSubmit = (event) => {
    event.preventDefault()

    if (isDisabled) {
      return
    }

    onAddTask({
      id: Date.now(),
      title: trimmedTitle,
      priority,
      completed: false,
    })

    setTitle('')
    setPriority('Sedang')
  }

  return (
    <form className="kartu" onSubmit={handleSubmit}>
      <div className="baris">
        <input
          type="text"
          className="input"
          placeholder="Tulis judul tugas (maks. 60 karakter)..."
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          aria-label="Judul tugas"
        />

        <select
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
          aria-label="Prioritas tugas"
        >
          <option value="Rendah">Rendah</option>
          <option value="Sedang">Sedang</option>
          <option value="Tinggi">Tinggi</option>
        </select>

        <button type="submit" className="tombol" disabled={isDisabled}>
          Tambah
        </button>
      </div>

      {isTooLong && (
        <p className="galat" role="alert">
          Judul tugas maksimal {MAX_TITLE_LENGTH} karakter (saat ini{' '}
          {title.length}/{MAX_TITLE_LENGTH}).
        </p>
      )}
    </form>
  )
}

export default TaskForm

