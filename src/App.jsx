import { useEffect, useLayoutEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Search from './components/Search'
import './App.css'
const API_BASE_URL = 'https://api.themoviedb.org/3/'
const API_KEY = import.meta.env.VITE_TMDP_API_KEY
const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}
function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [errorMessage, setErrorMessage] = useState(null)
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const fetchMovies = async () => {
    setLoading(true)
    setErrorMessage('')
    try {
      const endpoint = `${API_BASE_URL}discover/movie?sort_by=popularity.desc`
      const res = await fetch(endpoint, API_OPTIONS)
      if (!res.ok) {
        throw new Error("Faild to fetch movies")
      }
      const data = await res.json()
      if (data.Response === 'False') {
        setErrorMessage(data.Error || 'Failed to fetch movies')
        setMovies([])
        return;
      }
      setMovies(data.results || [])
    } catch (error) {
      console.log(`Error fetching movies: ${error}`)
      setErrorMessage('Error fetching movies. Please try again')
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    fetchMovies()

  }, [])
  return (
    <main>
      <div className="pattern">

      </div>
      <div className="wrapper">
        <header>
          <img src="./hero.png" alt="Hero Banner" />
          <h1 >Find <span className='text-gradient'>Movies</span> You'll Enjoy Without the Hassle</h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>
        <section className='all-movies'>
          <h2>All Movies</h2>
          {loading ? (
            <p className='text-white'>Loading</p>
          ) : errorMessage ? (<p className='text-red-500'>{errorMessage}</p>
          ) : (
          <ul>
            {movies.map((m) => (<p  key={m.id}className='text-white'>{m.title}</p>))}
          </ul>)}
        </section>
      </div>
    </main>
  )
}

export default App
