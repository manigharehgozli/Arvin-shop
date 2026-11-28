import { Outlet } from 'react-router-dom'
import Header from './components/layout/Header/Header'
import Footer from './components/layout/Footer/Footer'

function App() {
  return (
    <div className="flex min-h-dvh flex-col bg-stone-100 dark:bg-zinc-800">
      {' '}
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default App
