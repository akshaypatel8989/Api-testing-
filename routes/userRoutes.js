// import express from "express";
// import User from "../models/User.js"


// const router = express.Router();

// router.post("/register",async(req,res)=>{
//     try{
//         const {name, email,password} = req.body;
//         if(!name || !email || !password){
//         return res.status(400).json({message:"All filelds are required"})
//         }
//         const existingUser = await User.findOne({email},1000)
//         if(existingUser){
//             return res.status(400).json({message:"User already exists "})
//         }

//         const newUser = new User({name,email,password});
//         await newUser.save()
//        res.status(201).json({message:"User registered successfull"})

//     }catch(err){
//         console.error("Error in registrantion :",err);
//         res.status(500).json({massage:"Server Error",error:err.massage})
        

//     }
// })



// export default router;

// import express from "express";
// import User from "../models/User.js";

// const router = express.Router();

// router.post("/register", async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     if (!name || !email || !password) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     const newUser = new User({ name, email, password });
//     await newUser.save();

//     res.status(201).json({ message: "User registered successfully" });
//   } catch (err) {
//     console.error("Error in registration:", err);
//     res.status(500).json({ message: "Server Error", error: err.message });
//   }
// });

// export default router;

import express from "express";
import User from "../models/User.js";

const router = express.Router();

// ✅ POST /api/users/register
router.post("/register", async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = new User({ name, email });
    await newUser.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error("Error in registration:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;

