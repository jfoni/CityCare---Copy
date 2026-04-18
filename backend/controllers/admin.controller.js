const db = require('../config/db');

exports.getStats = async (req, res) => {
  try {
    const [total] = await db.execute('SELECT COUNT(*) as count FROM Complaints');
    const [pending] = await db.execute("SELECT COUNT(*) as count FROM Complaints WHERE status = 'Pending'");
    const [resolved] = await db.execute("SELECT COUNT(*) as count FROM Complaints WHERE status = 'Resolved'");
    const [investigation] = await db.execute("SELECT COUNT(*) as count FROM Complaints WHERE status = 'Under Investigation'");

    res.status(200).json({
      total: total[0].count,
      pending: pending[0].count,
      resolved: resolved[0].count,
      investigation: investigation[0].count
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching stats', error: err.message });
  }
};

exports.assignComplaint = async (req, res) => {
  try {
    const { complaint_id, department_id } = req.body;
    
    await db.execute(
      'INSERT INTO Complaint_Assignment (complaint_id, department_id) VALUES (?, ?)',
      [complaint_id, department_id]
    );

    // Also update status to 'Under Investigation' if it was 'Pending'
    const [complaint] = await db.execute('SELECT status FROM Complaints WHERE complaint_id = ?', [complaint_id]);
    if (complaint[0].status === 'Pending') {
      await db.execute("UPDATE Complaints SET status = 'Under Investigation' WHERE complaint_id = ?", [complaint_id]);
      await db.execute(
        "INSERT INTO Complaint_Status (complaint_id, status, notes) VALUES (?, ?, ?)",
        [complaint_id, 'Under Investigation', 'Assigned to department']
      );
    }

    res.status(200).json({ message: 'Complaint assigned successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error assigning complaint', error: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { complaint_id, status, notes } = req.body;
    
    await db.execute('UPDATE Complaints SET status = ? WHERE complaint_id = ?', [status, complaint_id]);
    
    await db.execute(
      'INSERT INTO Complaint_Status (complaint_id, status, notes) VALUES (?, ?, ?)',
      [complaint_id, status, notes]
    );

    res.status(200).json({ message: 'Status updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error updating status', error: err.message });
  }
};

exports.getAllComplaintsAdmin = async (req, res) => {
  try {
    const [complaints] = await db.execute(`
      SELECT c.*, u.name as user_name, d.department_name 
      FROM Complaints c
      LEFT JOIN Users u ON c.user_id = u.user_id
      LEFT JOIN Complaint_Assignment ca ON c.complaint_id = ca.complaint_id
      LEFT JOIN Departments d ON ca.department_id = d.department_id
      ORDER BY c.submit_date DESC
    `);
    res.status(200).json(complaints);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching all complaints', error: err.message });
  }
};

exports.getCategoryStats = async (req, res) => {
    try {
      const [stats] = await db.execute(`
        SELECT category, COUNT(*) as count 
        FROM Complaints 
        GROUP BY category
      `);
      res.status(200).json(stats);
    } catch (err) {
      res.status(500).json({ message: 'Error fetching category stats', error: err.message });
    }
};

exports.getAllUsers = async (req, res) => {
  try {
    const [users] = await db.execute('SELECT user_id, name, email, phone, role, created_at FROM Users');
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching users', error: err.message });
  }
};

exports.updateUserRole = async (req, res) => {
  try {
    const { email } = req.params;
    const { role } = req.body;
    await db.execute('UPDATE Users SET role = ? WHERE email = ?', [role, email]);
    res.status(200).json({ message: `User role updated to ${role}` });
  } catch (err) {
    res.status(500).json({ message: 'Error updating user role', error: err.message });
  }
};

exports.getAllStaff = async (req, res) => {
  try {
    const [staff] = await db.execute('SELECT * FROM Departments'); // In this context, staff seems linked to departments or a separate table
    // If frontend expects staff applications, we might need a separate table.
    // But the user prompt says "Departments: department_id, department_name, officer_name"
    // officer_name might be the 'staff'
    res.status(200).json(staff);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching staff', error: err.message });
  }
};

exports.deleteStaff = async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute('DELETE FROM Departments WHERE department_id = ?', [id]);
    res.status(200).json({ message: 'Staff/Department deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting staff', error: err.message });
  }
};
