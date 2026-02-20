const express = require('express')
const {signIn, signUp} = require("../controllers/authController")
const authMiddleWare = require('../middlewares/authMiddleware')


const userRouter =  express.Router()

// create a user api
userRouter
    .post('/signup',  signUp)
    .post('/signin',  signIn)







        module.exports = userRouter
