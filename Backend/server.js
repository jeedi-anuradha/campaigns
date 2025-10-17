// https://campaigns-1.onrender.com     deployed link

const express=require('express')
const mongoose=require('mongoose')
const dotenv=require('dotenv')
const cors=require('cors')
dotenv.config()
const campRoutes=require('./Routes/CampaignRoutes')

const port=process.env.PORT || 3001
const URI=process.env.MONGO_URI

mongoose.connect(URI).then(()=>console.log('Mongodb Connected successfully')).catch((error)=>console.log(error.message))

const app=express()

app.use(express.json())
app.use(cors())

app.use('/',campRoutes)
app.listen(port,()=>console.log(`server is running on http://localhost:${port}`))