const express=require('express')
const {isAuthenticated}=require('../Miiddleware/middleware')
const BookController=require('../controller/book.controller')
const router=express.Router()

router.post('/',isAuthenticated,BookController.addBook)
router.get('/',isAuthenticated,BookController.fetchAllBooks)
router.delete('/:id',isAuthenticated,BookController.deleteBook)
router.get('/user',isAuthenticated,BookController.recommendations)


module.exports=router