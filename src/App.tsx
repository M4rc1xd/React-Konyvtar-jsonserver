import './App.css'
import { useState, useEffect } from 'react'
import type { Book } from './components/Book'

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
    </>
  )
}

export default App
