import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'      // 👈 Ye line check karein, isi se App milta hai
import Admin from './Admin.jsx'  // 👈 Admin ke liye ye line zaroori hai
import './index.css'

const currentPath = window.location.pathname;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Agar browser me localhost:5173/admin likhoge to Admin page dikhega */}
    {currentPath === '/admin' ? <Admin /> : <App />}
  </React.StrictMode>,
)