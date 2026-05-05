import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import { GovernoratePage } from './pages/GovernoratePage'
import { HomePage } from './pages/HomePage'
import { MonumentPage } from './pages/MonumentPage'
import { NotFoundPage } from './pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'g/:governorateId', element: <GovernoratePage /> },
      { path: 'm/:monumentId', element: <MonumentPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
