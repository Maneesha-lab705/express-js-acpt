const db = require("../db/db-connection");

const saveEmployee = (req, res) => {
  const { name, age, salary } = req.body;

  // 👇 file comes from multer
  const photo = req.file ? req.file.filename : null;

  db.query(
    "INSERT INTO employee(name, age, salary, photo) VALUES (?,?,?,?)",
    [name, age, salary, photo],
    (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).send("Error saving data");
      }
      res.send("Employee saved with image");
    }
  );
};

const getAllEmployees = (req, res) => {
  db.query("SELECT * FROM employee", (err, results) => {
    if (err) {
      console.error(err);
      res.status(500).send("Error getting employees");
      return;
    }
    res.json(results);
  });
};

const updateEmployee = (req, res) => {
  const { id } = req.params;
  const { name, age, salary } = req.body;

  db.query(
    "UPDATE employee SET name = ?, age = ?, salary = ? WHERE id = ?",
    [name, age, salary, id],
    (err, results) => {
      if (err) {
        console.error(err);
        res.status(500).send("Error updating employee");
        return;
      }
      if (results.affectedRows === 0) {
        res.status(404).send("Employee not found");
        return;
      }
      res.send("Employee updated successfully");
    }
  );
};

const deleteEmployee = (req, res) => {
  const { id } = req.params;
  db.query("DELETE from employee where id = ? ", [id], (err, results) => {
    if (err) {
      console.error(err);
      res.status(500).send("Error deleting employee");
      return;
    }
    if (results.affectedRows === 0) {
      res.status(404).send("Employee not found");
      return;
    }
    res.send("Employee deleted successfully");
  });
};

const getFromId = (req, res) => {
  const { id } = req.params;
  db.query("SELECT * from employee where id = ?", [id], (err, results) => {
    if (err) {
      console.error(err);
      res.status(500).send("Error getting employee");
      return;
    }
    if (results.length === 0) {
      res.status(404).send("Employee not found");
      return;
    }
    res.json(results[0]);
  });
};

module.exports = {
  saveEmployee,
  getAllEmployees,
  updateEmployee,
  deleteEmployee,
  getFromId
};
