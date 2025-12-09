import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, createBrowserRouter, Route, Router, RouterProvider} from 'react-router'
import Home from './screens/home'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import PreMatricula from './screens/matricula'

function App() {
  
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home/>
    },
    {
      path: "/pre-matricula",
      element: <PreMatricula/>
    }
  ])

  return (
    <RouterProvider router={router} />
  )
}

export default App
