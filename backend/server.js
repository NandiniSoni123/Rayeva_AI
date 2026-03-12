const express = require("express")
const cors = require("cors")
require("dotenv").config()


const connectDB = require("./config/db")

const productRoutes = require("./routes/productRoutes")
const proposalRoutes = require("./routes/proposalRoutes")
const reportRoutes = require("./routes/reportRoutes")
const supportRoutes = require("./routes/supportRoutes")
const dashboardRoutes = require("./routes/dashboardRoutes");
const activityRoutes = require("./routes/activityRoutes");

const app = express()


connectDB()

app.use(cors())
app.use(express.json())



app.get("/", (req, res) => {
  res.send("Backend running")
})

const PORT = 5000



app.use("/api/products", productRoutes)
app.use("/api/proposals", proposalRoutes)
app.use("/api/reports", reportRoutes)
app.use("/api/support", supportRoutes)
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/activity", activityRoutes);


app.post("/api/activity", (req, res) => {
  const newActivity = req.body;

  activities.push(newActivity); 

  res.json({
    message: "Activity added successfully",
    data: newActivity
  });
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})