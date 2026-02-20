const express = require('express')

const {postBlog, editBlog, getBlogById, getAllBlogs, deleteBlogById} = require("../controllers/blogController")
const authMiddleWare = require('../middlewares/authMiddleware')


const blogRouter =  express.Router()

// create a user api
blogRouter
    .post('/post-blog', authMiddleWare, postBlog)
    //to edit blog
     .put('/edit-blog/:id', authMiddleWare, editBlog)
    //to get a blog
    .get('/get-blog/:id', authMiddleWare, getBlogById)
    //get all blogs
    .get('/getAllBlogs',  getAllBlogs)
     //delete blog
    .delete('/delete-blog/:id', authMiddleWare, deleteBlogById)








        module.exports = blogRouter
