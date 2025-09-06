require('dotenv').config()
const express = require('express');
const PORT = process.env.PORT || 5050;
const mongoose = require('mongoose')
const router = require('./router/playersRouter')
const app = express()
app.use(express.json())
app.use("/api/v1", router)
const db = process.env.db
mongoose.connect(db)
.then(() => {
  console.log('Connection to Database has been established successfully');
  app.listen(PORT, () => {
  console.log(`Server running on http://localhost: ${PORT}`);
})
})
.catch((error) => {
  console.log('Error connecting to Database', error.message);
})
