import express from 'express'
import app from './src/app.js'
import cors from 'cors'
import connectDB from './src/config/db.config.js'



app.use(express.json())



app.listen(3000,()=>{
    console.log('server is running on Port :3000')
    connectDB()
})
