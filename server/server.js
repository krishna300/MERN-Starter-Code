import dotenv from 'dotenv'
import cors from 'cors'
import express from 'express'
import connectDB from './db/config.js'

dotenv.config()
const app = express()

app.use(cors({
    origin:'*'
}))
const PORT = process.env.PORT || 5000

connectDB();

app.listen(PORT, () => {
    console.log(`Server listening on port: ${PORT}`)
})