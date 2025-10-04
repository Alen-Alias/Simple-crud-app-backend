const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/product.route.js");
//to get model or table
const Product = require("./models/product.model");
const app = express();

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//routes
app.use("/api/products", productRoutes);

//default page
app.get("/", (req, res) => {
  res.send("Hello from Node API Server Updated");
});


//connection to database
mongoose
  .connect(
    "mongodb+srv://admin:gpIDWfc6oFTxm8Wf@backenddb.zsupvly.mongodb.net/Node-API?retryWrites=true&w=majority&appName=Backenddb"
  )
  .then(() => {
    console.log("Connected to database!");
    app.listen(3000, () => {
      console.log("Server is runing in port 3000");
    });
  })
  .catch(() => {
    console.log("Connection failed!");
  });

//gpIDWfc6oFTxm8Wf
