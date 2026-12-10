import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import LoginPage from './pages/LoginPage.jsx'
import Root from './components/Root.jsx'
import SignUpPage from './pages/SignUpPage.jsx'


const router = createBrowserRouter(createRoutesFromElements(
  <Route path='/' element={<Root />}>
      <Route path='login' element={<LoginPage />} />
      <Route path='signup' element={<SignUpPage />} />
  </Route>
))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
