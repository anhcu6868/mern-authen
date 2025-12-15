import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import connectDB from './config/mongodb.js'
import authRouter from './routes/authRoutes.js'
import userRouter from './routes/userRoutes.js'

dotenv.config()
const PORT = process.env.PORT || 5000
connectDB()
const app = express()
app.use(express.json())
app.use(cookieParser())
const allowedOrigins = ['http://localhost:1404']
app.use(cors({origin: allowedOrigins, credentials: true}))

// API endpoints
app.get('/hello', (req, res) =>{
    res.json("Hello from server!")
})

app.use('/api/auth', authRouter)
app.use('/api/user', userRouter)

app.listen(PORT, () => {
    console.log("Server listening on port: " + PORT)
})

