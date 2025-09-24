const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const noteRoutes = require("./routes/noteRoute");
const app = express();

app.use(express.json());
app.use(cors());

connectDB();
app.get("/", (req,res) => {
    res.send("API is running");
})

app.use("/api/notes",noteRoutes);


const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})