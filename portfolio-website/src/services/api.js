const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Projects API
export const fetchProjects = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/projects`)
    if (!response.ok) throw new Error('Failed to fetch projects')
    return await response.json()
  } catch (error) {
    console.error('Error fetching projects:', error)
    return []
  }
}

export const createProject = async (projectData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(projectData)
    })
    if (!response.ok) throw new Error('Failed to create project')
    return await response.json()
  } catch (error) {
    console.error('Error creating project:', error)
    throw error
  }
}

// Skills API
export const fetchSkills = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/skills`)
    if (!response.ok) throw new Error('Failed to fetch skills')
    return await response.json()
  } catch (error) {
    console.error('Error fetching skills:', error)
    return { testing: [], development: [], soft: [] }
  }
}

// Contact API
export const submitContact = async (contactData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contactData)
    })
    if (!response.ok) throw new Error('Failed to submit contact')
    return await response.json()
  } catch (error) {
    console.error('Error submitting contact:', error)
    throw error
  }
}

// Health check
export const checkBackend = async () => {
  try {
    const response = await fetch(`${API_BASE_URL.replace('/api', '')}/api/health`)
    return response.ok
  } catch (error) {
    console.error('Backend not available:', error)
    return false
  }
}
