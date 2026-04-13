const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const User = require("../freshback/Modules/Schema");
const { verifyToken, isAdmin } = require("../freshback/Middleware/auth");

const app = express();

app.use(express.json());
  app.use(express.urlencoded({extended:true}));

app.use(cors());




// 🟢 REGISTER
app.post("/register", async (req, res) => {
  try {
    const { firstName, lastName, contact, email, password } = req.body;

    console.log(req.body);

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      firstName,
      lastName,
      contact,
      email,
      password: hashedPassword,
    });

    console.log("USER SAVED:", user);

    res.json(user);
  } catch (error) {
    console.log("ERROR:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
});


// 🔵 LOGIN
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) 
    return res.send("User not found ❌");

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) return res.send("Wrong password ❌");

  const token = jwt.sign(
    { id: user._id, role: user.role },
    "secretKey",
    { expiresIn: "1h" }
  );
  console.log(token);
  res.json({ token });
});

app.get('/users', async (req, res) => {
  const users = await User.find().select("-password");
  console.log(users);
  res.send(users);
});


// 🟡 PROTECTED ROUTE (Authentication)
app.get("/profile", verifyToken, async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json(user);
});


// 🔴 ADMIN ROUTE (Authorization)
app.delete("/user/:id", verifyToken, isAdmin, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.send("User deleted ✅");
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});