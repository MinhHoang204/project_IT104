import React from 'react'
import { RouterProvider } from 'react-router-dom';
import { routers } from './routes/Router';
import "./App.css";

export default function App() {
  return (
    <div>
      <RouterProvider router={routers}></RouterProvider>
    </div>
  )
}
