const express=require('express')
const UserController=require('../controller/user.controller')
const {isAuthenticated}=require('../Miiddleware/middleware')

const router=express.Router()

router.post('/register',UserController.register)
router.post('/login',UserController.login)
router.get('/logout',isAuthenticated,UserController.logout)

module.exports=router