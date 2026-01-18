const express = require('express')
const router = express.Router();
const verifyToken = require("../middleware/auth");
const upload = require("../middleware/upload");


const {saveEmployee, getAllEmployees, updateEmployee, deleteEmployee, getFromId} = require("../controller/employee-controller");

router.post("/save", verifyToken, upload.single("photo"), saveEmployee);
router.get("/getall",verifyToken, getAllEmployees);
router.put("/update/:id", updateEmployee);
router.delete("/delete/:id", deleteEmployee);
router.get("/getbyid/:id", getFromId);

module.exports = router;