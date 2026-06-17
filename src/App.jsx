import React from 'react'
import Home from './components/Home/Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Fruits from './components/Fruits/Fruits'
import Dairy from './components/Dairy/Dairy'
import SeaFood from './components/SeaFood/SeaFood'
import AllProducts from './components/AllProducts/AllProducts'
import Layout from './components/Layout/Layout'
import About from './components/About/About'
import Process from './components/Process/Process'
import Contact from './components/Contact/Contact'
import FAQ from './components/FAQ/FAQ'
import Support from './components/Support/Support'
import Feedback from './components/Feedback/Feedback'
const App = () => {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          path: '/',
          element: <Home />
        },

        {
          path: '/fruits',
          element: <Fruits />
        },
        {
          path: '/dairy',
          element: <Dairy />,
        },
        {
          path: '/seafood',
          element: <SeaFood />,
        },
        {
          path: '/allproducts',
          element: <AllProducts />,
        },
        {
          path:'/about',
          element: <About />
        },
        {
          path:'/process',
          element: <Process />
        },
        {
          path:'/contact',
          element: <Contact />
        },
        {
          path:'/faq',
          element: <FAQ />
        },
        {
          path:'/feedback',
          element: <Feedback />
        },
        {
          path:'/support',
          element: <Support />
        }
      ]
    }
  ])

  return <RouterProvider router={router} />
}

export default App

