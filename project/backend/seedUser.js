require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Note = require("./models/Note");

const DEMO_EMAIL = "demo@classy.com";
const DEMO_PASSWORD = "password123";

const seedUser = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);
    const user = await User.create({
      name: "Demo Student",
      email: DEMO_EMAIL,
      passwordHash,
    });

    console.log(`Created user: ${DEMO_EMAIL} / ${DEMO_PASSWORD}`);

    await Note.create([
      {
        title: "Web App Development",
        content: "Fast-paced but rewarding, it is great for practical experience and Hadi Mohammadi is a great professor!",
        course: "COSI 152A",
        grade: "A",
        stars: 5,
        author: user._id,
      },
      {
        title: "Introduction to Problem Solving in Python",
        content: "A good introduction to coding work, but I would skip it if you have some previous CS experience.",
        course: "COSI 10A",
        grade: "A",
        stars: 4,
        author: user._id,
      },
    ]);

    console.log("Created reviews");

    await mongoose.connection.close();
    console.log("Done");
  } catch (err) {
    console.error(err);
    await mongoose.connection.close();
  }
};

seedUser();
