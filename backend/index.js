const express=require('express')
const dotenv=require('dotenv')
const ConnectToDb=require('./db')
dotenv.config()


const http=require('http')
const app=express()
const cors=require('cors')
ConnectToDb()


const server=http.createServer(app)
const authRoutes=require('./routes/user.routes')
const bookRoutes=require('./routes/books.routes')


app.use(cors())
const cookieParser = require('cookie-parser');
app.use(cookieParser());
app.use(express.json({ limit: '10mb' })); 
app.use(express.urlencoded({ limit: '10mb', extended: true }));

app.use('/api/auth',authRoutes)
app.use('/api/books',bookRoutes)

const PORT=process.env.PORT || 5000
server.listen(PORT,()=>{
    console.log(`Server is listening on port ${PORT}`)
})