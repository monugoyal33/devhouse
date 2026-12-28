import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import App from './App.jsx'
import '@fontsource-variable/manrope'
import './styles/global.css'

const root = document.getElementById('root')
const Router = import.meta.env.MODE === 'preview' ? MemoryRouter : BrowserRouter
const app = <React.StrictMode><Router><App /></Router></React.StrictMode>
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
