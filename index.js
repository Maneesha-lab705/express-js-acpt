require("dotenv").config();
const express = require('express')
const app = express()
const port = 3000

console.log(process.env.DB_USER);

app.use(express.json());       // parse JSON request body
app.use(express.urlencoded({ extended: true })); // parse URL-encoded forms

const employeeRoutes = require("./routes/employee-routes");

app.use("/uploads", express.static("uploads"));

app.use("/auth", require("./routes/auth-routes"));
app.use("/api/v1/employee" , employeeRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
