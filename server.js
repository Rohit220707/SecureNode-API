const express = require("express");
require("dotenv").config();
require("./database/conn");
const bodyParser = require("body-parser");
const sendEmail = require("./utils/sendEmail");  
const { otpEmailTemplate } = require("./utils/emailTemplate");
const bcrypt = require("bcrypt");

const app = express();
const PORT = 5000 || process.env.PORT;
app.use(express.json());
app.use(bodyParser.json());

//starting route to check health of server
app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello from express server" });
});

// =================== ADD TEST EMAIL ROUTE HERE ===================
app.get("/test-email", async (req, res) => {
  try {
    const html = otpEmailTemplate("Rohit", "123456");

    await sendEmail(
      "yourEmail@gmail.com",   // change to your email
      "Test HTML Email from Node Server",
      "Your OTP system is working successfully (plain text).",
      html
    );

    res.json({ message: "Test email sent successfully!" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to send test email",
      error: error.message,
    });
  }
});

// =================================================================

// your normal routes
app.use("/", require("./controller/auth"));
app.use("/", require("./controller/product"));
app.use("/", require("./controller/user"));

//Not found
app.use((req, res) => {
  res.status(404).json({
    error: "Not found",
    message: "The requested route does not exist",
  });
});

app.listen(PORT, (err) => {
  if (err) {
    console.log("server failed to start", err);
    return;
  }
  console.log(`Server is running on port ${PORT} `);
});
