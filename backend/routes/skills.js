import express from 'express'

const router = express.Router()

// Skills data
const skillsData = {
  testing: [
    'Manual Testing',
    'Playwright',
    'BrowserStack',
    'Test Case Design',
    'Functional Testing',
    'Postman',
    'Regression Testing',
    'Smoke Testing'
  ],
  development: [
    'HTML & CSS',
    'JavaScript',
    'API Testing',
    'Swagger'
  ],
  soft: [
    'Communication',
    'Teamwork',
    'Problem Solving',
    'Leadership',
    'Public Speaking',
    'Time Management'
  ]
}

// Get all skills
router.get('/', (req, res) => {
  try {
    res.json(skillsData)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
