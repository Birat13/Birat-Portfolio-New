import express from 'express'
import Contact from '../models/Contact.js'

const router = express.Router()

// Get all contact messages
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 })
    res.json(contacts)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create contact message
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields are required' })
    }

    const contact = new Contact({ name, email, message })
    const savedContact = await contact.save()

    res.status(201).json({
      message: 'Thank you for your message! I will get back to you soon.',
      contact: savedContact
    })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Delete contact message
router.delete('/:id', async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id)
    if (!contact) {
      return res.status(404).json({ error: 'Contact message not found' })
    }
    res.json({ message: 'Contact message deleted successfully', contact })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
