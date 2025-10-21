const express = require("express");
const User = require("../models/User");

const bcrypt = require("bcrypt");
const router = express.Router();
const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET;

const { generateAccesstoken } = require("../utils/jwtUtils");
const { login, refreshToken } = require("../controllers/authController");

router.post("/register", async (req, res) => {
  const { fullName, email, password, agreedToTerms } = req.body;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.status(400).json({ error: "Email alreay exists" });
  } else {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      fullName,
      email,
      password: hashedPassword,
      agreedToTerms,
    });
    await user.save();
    res.json({ status: true, message: "Registration successful" });
  }
});

// router.post("/login", async (req, res) => {
//   const { email, password } = req.body;

//   //check user existence

//   const user = await User.findOne({ email });

//   if (!user) {
//     return res.status(400).json({ error: "Invalid email or password" });
//   } else {
//     //Compare passowrds

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(400).json({ error: "Invalid email or password" });
//     }
//     //generate token
//     // const token = jwt.sign({ _id: user._id, email: user.email }, JWT_SECRET, {
//     //   expiresIn: "1m",
//     // });

//     const token = generateAccesstoken(user._id, user.email);

//     //send response

//     res.json({
//       status: true,
//       message: "Logging successful",
//       token,
//       user: {
//         fullName: user.fullName,
//         email: user.email,
//       },
//     });
//   }
// });

router.post("/login", login);
router.get("/refresh", refreshToken);
module.exports = router;
