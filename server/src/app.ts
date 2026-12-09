
import express from 'express'
import './database/connection'
import profileRoute from './routes/profileRoute'
import experienceRoute from './routes/experienceRoute'
import projectRoute from './routes/projectRoute'
import skillRoute from './routes/skillRoute'
import contactRoute from'./routes/contactRoute'
import aboutRoute from'./routes/aboutRoute'
import factRoute from './routes/factRoute'
import serviceRoute from './routes/serviceRoute'
import cors from 'cors'

const app = express()
app.use(cors({
    origin: "https://portfolio-asu.vercel.app/"
}))


app.use(express.json());
app.use(express.static("./src/uploads"))

app.use("/api/profile",profileRoute)
app.use("/api/experience",experienceRoute)
app.use("/api/project",projectRoute)
app.use("/api/skill",skillRoute)
app.use("/api/contact",contactRoute)
app.use("/api/about",aboutRoute)
app.use("/api/fact",factRoute)
app.use("/api/service",serviceRoute)




export default app;