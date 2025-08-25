import cookieParser from "cookie-parser"
import cors from "cors"
import "dotenv/config"
import express from "express"
import helmet from "helmet"
import { connectDB } from "./config/connect-db.js"
import { jobsRouter } from "./routers/jobs.js"
import { usersRouter } from "./routers/users.js"

const app = express()

// connect to db
connectDB()

// middlewares
app.use(cors(
  {
    credentials: true,
    origin: "http://localhost:3000"
  }
))
app.use(helmet())
app.use(express.json())
app.use(express.static("public"))
app.use(cookieParser())

// routers
app.use("/users", usersRouter)
app.use("/jobs", jobsRouter)


app.get("/ping", async (req, res) => {
  res.send("pong")
})

app.get("/hello", async (req, res) => {
  res.send("world")
})

app.listen(process.env.PORT, () => {
  console.log("Server is running on port", process.env.PORT)
})