import express from 'express'
import userRoute from './routes/userRoute.js'
import connectDB from './config/connection.js'
const app = express()
const port = 3000


app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/', userRoute)

const startServer = async () => {
  await connectDB();

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
};

startServer();