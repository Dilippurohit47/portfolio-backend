import express from "express"
import cors from "cors"
import dotenv from "dotenv"
dotenv.config()
const server = express()

server.use(cors())
server.use(express.json())
const app = express.Router()

app.get("/",(req,res) =>{
    res.status(200).json("server is running")
})

app.get("/get-7d-logs",async(req,res) =>{
    try {
          const response = await fetch("https://wakatime.com/api/v1/users/current/summaries?range=last_7_days", {
    headers: {
      Authorization: `Basic ${Buffer.from(`${process.env.WAKATIME_API_KEY}` + ":").toString("base64")}`,
    },
  });
  const data  =await response.json()
let seven_days_log = data.data
  res.status(200).json({
    message:"Logs get successfully",
    success:true,
    seven_days_logs:seven_days_log
  })
    } catch (error) {
        console.log(error)
        res.status(500).json({
          error:"Internal server error"
        })
    }
})


app.get("/get-today-logs",async(req,res) =>{
  try {
    const response = await fetch(`https://wakatime.com/api/v1/users/current/summaries?range=today`,{
      headers:{
        Authorization:`Basic ${Buffer.from(`${process.env.WAKATIME_API_KEY}` + ":").toString("base64")}`,
      }
    })
    
    const data = await response.json()
    res.status(200).json({
      message:"today range get successfully",
      success:true,
      today_logs:data
    })
  } catch (error) {
    console.log("error in getting today range logs",error)
    res.status(500).json({
      error:"Internal server error"
    })
  }
})

server.use("/",app)
const PORT = process.env.PORT || 5000
server.listen(PORT,() =>{
    console.log("server is running on port http://localhost:5000")
})