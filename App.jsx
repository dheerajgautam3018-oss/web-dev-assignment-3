import { useState } from 'react'
import Header from './components/Header'
import StudentTable from './components/StudentTable'
import AddStudentForm from './components/AddStudentForm'
import './App.css'

const initialStudents = [
  { id: 1, name: 'Arjun Mehta',   score: 82 },
  { id: 2, name: 'Priya Singh',   score: 35 },
  { id: 3, name: 'Rahul Verma',   score: 67 },
  { id: 4, name: 'Sneha Kapoor',  score: 91 },
  { id: 5, name: 'Vikram Nair',   score: 28 },
  { id: 6, name: 'Ananya Joshi',  score: 54 },
]

let nextId = initialStudents.length + 1

function App() {
  const [students, setStudents] = useState(initialStudents)

  const handleUpdateScore = (id, newScore) => {
    setStudents(prev =>
      prev.map(s => s.id === id ? { ...s, score: newScore } : s)
    )
  }

  const handleAddStudent = (name, score) => {
    setStudents(prev => [...prev, { id: nextId++, name, score }])
  }

  const passing = students.filter(s => s.score >= 40).length
  const failing  = students.length - passing

  return (
    <div className="app">
      <Header total={students.length} passing={passing} failing={failing} />
      <StudentTable students={students} onUpdateScore={handleUpdateScore} />
      <AddStudentForm onAddStudent={handleAddStudent} />
      <footer className="footer">
        Pass threshold: 40 &nbsp;·&nbsp; Scores: 0 – 100
      </footer>
    </div>
  )
}

export default App
