const express = require('express')
const routes = express.Router()
const { login, signup, logout, getProfile, changePassword } = require('../controllers/authController')
const { validateTokenMiddleware } = require('../middlewares/validateToken')

routes.post('/login', login)
routes.post('/signup', signup)
routes.post('/logout', logout)
routes.get('/profile', validateTokenMiddleware, getProfile)
routes.put('/change-password', validateTokenMiddleware, changePassword)

module.exports = routes;