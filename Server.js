// import express from "express";
// import cors from "cors";
// import morgan from "morgan";
// import dotenv from "dotenv";
// import userRoutes from "./routes/userRoutes.js"
 
// dotenv.config();
// const app = express();

// app.use(express.json())
// app.use(cors())
// app.use(morgan("dev"))

// app.get ('/',(req,res)=>{
//     res.status(200).send("Server is runing ")
// })
// app.use("/api/users",userRoutes);

// const PORT = process.env.PORT || 5000;

// app.listen(PORT ,()=>{
//     console.log(`Server running on Port ${PORT}`)
// })

// import express from "express";
// import mongoose from "mongoose";
// import dotenv from "dotenv";
// import cors from "cors";
// import userRoutes from "./routes/userRoutes.js";

// dotenv.config();

// const app = express();
// app.use(cors());
// app.use(express.json()); // For JSON body parsing

// // MongoDB Connection
// mongoose
//   .connect(process.env.MONGO_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// // Routes
// app.use("/api/users", userRoutes);

// // Default route
// app.get("/", (req, res) => {
//   res.send("API is running...");
// });

// // Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on Port ${PORT}`));



import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/formDB")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("DB Connection Error:", err));

// ✅ Schema & Model
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
});

const User = mongoose.model("User", userSchema);

// ✅ Route (POST API)
app.post("/api/users", async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "All fields required" });
    }

    const newUser = new User({ name, email });
    await newUser.save();

    res.status(201).json({ message: "User saved successfully", data: newUser });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ✅ Start Server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
