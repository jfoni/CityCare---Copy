const db = require('../config/db');

exports.createDepartment = async (req, res) => {
  try {
    const { department_name, officer_name } = req.body;
    await db.execute(
      'INSERT INTO Departments (department_name, officer_name) VALUES (?, ?)',
      [department_name, officer_name]
    );
    res.status(201).json({ message: 'Department created successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error creating department', error: err.message });
  }
};

exports.getAllDepartments = async (req, res) => {
  try {
    const [departments] = await db.execute('SELECT * FROM Departments');
    res.status(200).json(departments);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching departments', error: err.message });
  }
};
