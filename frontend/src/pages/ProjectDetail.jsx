import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

const ProjectDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [project, setProject] = useState(null)
  const [tasks, setTasks] = useState([])
  const [users, setUsers] = useState([])
  const [showTaskModal, setShowTaskModal] = useState(false)
  const [taskForm, setTaskForm] = useState({ title: '', description: '', status: 'To Do', priority: 'Medium', dueDate: '', assignedTo: '' })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProject()
    fetchTasks()
    fetchUsers()
  }, [id])

  const fetchProject = async () => {
    try {
      const res = await axios.get(`/api/projects/${id}`)
      setProject(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const fetchTasks = async () => {
    try {
      const res = await axios.get(`/api/tasks?project=${id}`)
      setTasks(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const fetchUsers = async () => {
    try {
      const res = await axios.get('/api/auth/users')
      setUsers(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const handleTaskSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/api/tasks', { ...taskForm, project: id })
      setShowTaskModal(false)
      setTaskForm({ title: '', description: '', status: 'To Do', priority: 'Medium', dueDate: '', assignedTo: '' })
      fetchTasks()
    } catch (err) {
      console.error(err)
    }
  }

  const updateTaskStatus = async (taskId, status) => {
    try {
      await axios.put(`/api/tasks/${taskId}`, { status })
      fetchTasks()
    } catch (err) {
      console.error(err)
    }
  }

  const deleteProject = async () => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await axios.delete(`/api/projects/${id}`)
        navigate('/projects')
      } catch (err) {
        console.error(err)
      }
    }
  }

  if (loading) return <div className="p-8">Loading...</div>
  if (!project) return <div className="p-8">Project not found</div>

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-start mb-8">
        <div>
          <button onClick={() => navigate('/projects')} className="text-blue-500 mb-2">&larr; Back to Projects</button>
          <h1 className="text-3xl font-bold">{project.name}</h1>
          <p className="text-gray-600 mt-2">{project.description}</p>
        </div>
        <div className="flex space-x-2">
          <button onClick={() => setShowTaskModal(true)} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">+ Add Task</button>
          <button onClick={deleteProject} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">Delete Project</button>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">Team Members</h2>
        <div className="flex flex-wrap gap-2">
          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">{project.owner.name} (Owner)</span>
          {project.members.map(member => (
            <span key={member._id} className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full">{member.name}</span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h3 className="text-lg font-bold mb-4 text-yellow-600">To Do</h3>
          <div className="space-y-4">
            {tasks.filter(t => t.status === 'To Do').map(task => (
              <div key={task._id} className="bg-white p-4 rounded-lg shadow">
                <h4 className="font-semibold">{task.title}</h4>
                <p className="text-sm text-gray-600">{task.description}</p>
                <div className="mt-2 text-sm">
                  {task.assignedTo && <p className="text-gray-500">Assigned: {task.assignedTo.name}</p>}
                  {task.dueDate && (
                    <p className={`${new Date(task.dueDate) < new Date() ? 'text-red-600' : 'text-gray-500'}`}>
                      Due: {new Date(task.dueDate).toLocaleDateString()}
                    </p>
                  )}
                </div>
                <div className="mt-2 flex space-x-2">
                  <button onClick={() => updateTaskStatus(task._id, 'In Progress')} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">→ In Progress</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-4 text-blue-600">In Progress</h3>
          <div className="space-y-4">
            {tasks.filter(t => t.status === 'In Progress').map(task => (
              <div key={task._id} className="bg-white p-4 rounded-lg shadow">
                <h4 className="font-semibold">{task.title}</h4>
                <p className="text-sm text-gray-600">{task.description}</p>
                <div className="mt-2 text-sm">
                  {task.assignedTo && <p className="text-gray-500">Assigned: {task.assignedTo.name}</p>}
                  {task.dueDate && (
                    <p className={`${new Date(task.dueDate) < new Date() ? 'text-red-600' : 'text-gray-500'}`}>
                      Due: {new Date(task.dueDate).toLocaleDateString()}
                    </p>
                  )}
                </div>
                <div className="mt-2 flex space-x-2">
                  <button onClick={() => updateTaskStatus(task._id, 'To Do')} className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">← To Do</button>
                  <button onClick={() => updateTaskStatus(task._id, 'Done')} className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">→ Done</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-4 text-green-600">Done</h3>
          <div className="space-y-4">
            {tasks.filter(t => t.status === 'Done').map(task => (
              <div key={task._id} className="bg-white p-4 rounded-lg shadow">
                <h4 className="font-semibold">{task.title}</h4>
                <p className="text-sm text-gray-600">{task.description}</p>
                <div className="mt-2 text-sm">
                  {task.assignedTo && <p className="text-gray-500">Assigned: {task.assignedTo.name}</p>}
                  {task.dueDate && <p className="text-gray-500">Due: {new Date(task.dueDate).toLocaleDateString()}</p>}
                </div>
                <div className="mt-2">
                  <button onClick={() => updateTaskStatus(task._id, 'In Progress')} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">← In Progress</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showTaskModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Add New Task</h2>
            <form onSubmit={handleTaskSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border rounded"
                  value={taskForm.title}
                  onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Description</label>
                <textarea
                  className="w-full px-3 py-2 border rounded"
                  value={taskForm.description}
                  onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-gray-700 mb-2">Status</label>
                  <select
                    className="w-full px-3 py-2 border rounded"
                    value={taskForm.status}
                    onChange={(e) => setTaskForm({ ...taskForm, status: e.target.value })}
                  >
                    <option value="To Do">To Do</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Done">Done</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Priority</label>
                  <select
                    className="w-full px-3 py-2 border rounded"
                    value={taskForm.priority}
                    onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-gray-700 mb-2">Due Date</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border rounded"
                    value={taskForm.dueDate}
                    onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Assign To</label>
                  <select
                    className="w-full px-3 py-2 border rounded"
                    value={taskForm.assignedTo}
                    onChange={(e) => setTaskForm({ ...taskForm, assignedTo: e.target.value })}
                  >
                    <option value="">Unassigned</option>
                    {users.map(user => (
                      <option key={user._id} value={user._id}>{user.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex space-x-4">
                <button type="submit" className="flex-1 bg-blue-500 text-white py-2 rounded hover:bg-blue-600">Add Task</button>
                <button type="button" onClick={() => setShowTaskModal(false)} className="flex-1 bg-gray-200 py-2 rounded hover:bg-gray-300">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProjectDetail
