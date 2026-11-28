const dotenv = require("dotenv")
dotenv.config()
const app = require("./src/app")
const connectTOdb = require("./src/config/db")
const express = require("express");
const path = require("path");


// Serve frontend in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/build')));
  
  app.use((req, res) => {
    res.sendFile(path.resolve(__dirname, '../frontend/build/index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.send('ShopNest API is running in Development mode...');
  });
}

connectTOdb()

const port = process.env.PORT || 5000 
app.listen(port, ()=>{
    console.log(`App is running on port ${port}`)
})