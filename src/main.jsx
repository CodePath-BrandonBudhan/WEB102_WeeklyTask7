import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Link, Route, Routes } from 'react-router'
import Layout from './routes/Layout.jsx'
import DetailView from './routes/DetailView.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout/>}>
        <Route index element={<App/>}/>
        <Route path="/coinDetails/:symbol" element={<DetailView/>}/>
        <Route
          path="*"
          element={
            <main>
              <p>There's nothing here!</p>
              <Link style={{ color: "black" }} to="/">
                <button>
                  Back to Home
                </button>
              </Link>
            </main>
          }
        />
      </Route>
    </Routes>
  </BrowserRouter>
)
