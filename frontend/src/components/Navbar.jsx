import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useContext(AuthContext)

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-gray-800">TaskManager</Link>
          </div>
          {user && (
            <div className="flex items-center space-x-4">
              <Link to="/" className="text-gray-700 hover:text-gray-900">Dashboard</Link>
              <Link to="/projects" className="text-gray-700 hover:text-gray-900">Projects</Link>
              <span className="text-gray-600">Hi, {user.name}</span>
              <span className={`px-2 py-1 rounded text-xs ${user.role === 'Admin' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>{user.role}</span>
              <button onClick={logout} className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded">Logout</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
