
const express = require('express')
const route = express.Router()

const allController = require('../controller/allController')

route.get('/home', allController.home)
route.get('/about', allController.about)

module.exports = route