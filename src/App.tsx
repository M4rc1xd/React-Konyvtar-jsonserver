import './App.css'
import { useState, useEffect } from 'react'
import type { Book } from './components/Book'
import Kiiras from './components/kiiras'

function App() {
  const [books, setBooks] = useState<Book[]>([])
  useEffect(() => {
    try{
      async function beolvas() {
        const response = await fetch('/books.json')
        const data = await response.json()
        setBooks(data.books)
      }
      beolvas()
    } catch (error) {
      console.error('Error fetching books:', error)
    }
  }, [])


  return (
    <>
    <div style={{display: "flex", justifyContent: "center", alignItems: "center", flexWrap: "wrap"}}>
  <Kiiras books={books} />
  </div>
    </>
  )
}

export default App
