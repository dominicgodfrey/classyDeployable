const express = require("express")
const dotenv = require("dotenv")
const notesRouter = require("./routes/notes")
const authRouter = require("./routes/auth")
const mongoose = require("mongoose")
const cors = require("cors")

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.set("trust proxy", 1)
app.use(cors({origin: process.env.CLIENT_URL, credentials: true}))
app.use(express.json())

app.use('/api/notes', notesRouter);
app.use('/api/auth', authRouter);

app.use((err, req, res, next) => {
  const status = err.status || 500;

  console.error(err);

  res.status(status).json({
    error: {
      message: status < 500 ? err.message : 'Internal server error',
      details: status < 500 ? err.details : undefined
    }
  });
});

mongoose.connect(process.env.MONGODB_URI).then(()=>{
  console.log("Connected to MongoDB!")
  app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`)
})
}).catch((err)=>{
  console.log("Failed to connect to MongoDB", err)
})
