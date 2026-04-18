const db = require('../config/db');

// Generate unique complaint ID: CC-YYYYMMDD-XXXX
const generateComplaintId = () => {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.floor(1000 + Math.random() * 9000);
  return `CC-${date}-${random}`;
};

exports.createComplaint = async (req, res) => {
  try {
    const { category, description, location, reporterRegion, reporterDistrict, image: bodyImage } = req.body;
    const userId = req.user.id;
    const complaintId = generateComplaintId();
    
    // Use uploaded file if present, otherwise use the URL from body (e.g. from imgbb)
    let image = req.file ? `/uploads/${req.file.filename}` : (bodyImage || null);
    
    // Combine region and district for location if needed
    const finalLocation = location || (reporterRegion && reporterDistrict ? `${reporterDistrict}, ${reporterRegion}` : 'Unknown');

    await db.execute(
      'INSERT INTO Complaints (complaint_id, user_id, category, description, location, image, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [complaintId, userId, category, description, finalLocation, image, 'Pending']
    );

    // Initial status entry
    await db.execute(
      'INSERT INTO Complaint_Status (complaint_id, status, notes) VALUES (?, ?, ?)',
      [complaintId, 'Pending', 'Complaint submitted']
    );

    res.status(201).json({ message: 'Complaint created successfully', complaintId });
  } catch (err) {
    res.status(500).json({ message: 'Error creating complaint', error: err.message });
  }
};

exports.getMyComplaints = async (req, res) => {
  try {
    const userId = req.user.id;
    const [complaints] = await db.execute(
      'SELECT * FROM Complaints WHERE user_id = ? ORDER BY submit_date DESC',
      [userId]
    );
    res.status(200).json(complaints);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching complaints', error: err.message });
  }
};

exports.getComplaintById = async (req, res) => {
  try {
    const { id } = req.params;
    const [complaints] = await db.execute('SELECT * FROM Complaints WHERE complaint_id = ?', [id]);
    
    if (complaints.length === 0) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    const [history] = await db.execute(
      'SELECT * FROM Complaint_Status WHERE complaint_id = ? ORDER BY update_time DESC',
      [id]
    );

    res.status(200).json({ ...complaints[0], history });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching complaint details', error: err.message });
  }
};

exports.searchComplaints = async (req, res) => {
  try {
    const { query, status, category } = req.query;
    let sql = 'SELECT * FROM Complaints WHERE 1=1';
    const params = [];

    if (query) {
      sql += ' AND (complaint_id LIKE ? OR category LIKE ? OR location LIKE ?)';
      const searchTerm = `%${query}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }
    if (status) {
      sql += ' AND status = ?';
      params.push(status);
    }
    if (category) {
      sql += ' AND category = ?';
      params.push(category);
    }

    sql += ' ORDER BY submit_date DESC';
    const [complaints] = await db.execute(sql, params);
    res.status(200).json(complaints);
  } catch (err) {
    res.status(500).json({ message: 'Error searching complaints', error: err.message });
  }
};

exports.deleteComplaint = async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute('DELETE FROM Complaints WHERE complaint_id = ?', [id]);
    res.status(200).json({ message: 'Complaint deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting complaint', error: err.message });
  }
};

exports.upvoteComplaint = async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute('UPDATE Complaints SET upvotes = upvotes + 1 WHERE complaint_id = ?', [id]);
    res.status(200).json({ message: 'Upvoted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error upvoting', error: err.message });
  }
};

exports.getAllComplaints = async (req, res) => {
  try {
    const { status, limit, page } = req.query;
    let sql = 'SELECT * FROM Complaints WHERE 1=1';
    const params = [];

    if (status) {
      sql += ' AND status = ?';
      params.push(status);
    }

    sql += ' ORDER BY submit_date DESC';

    if (limit) {
      const pageSize = parseInt(limit);
      const currentPage = parseInt(page) || 1;
      const offset = (currentPage - 1) * pageSize;
      
      sql += ' LIMIT ? OFFSET ?';
      params.push(pageSize.toString(), offset.toString());
    }

    const [complaints] = await db.execute(sql, params);
    res.status(200).json(complaints);
  } catch (err) {
    console.error("Database Error:", err);
    res.status(500).json({ message: 'Error fetching complaints', error: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, note } = req.body;
    
    await db.execute('UPDATE Complaints SET status = ? WHERE complaint_id = ?', [status, id]);
    
    await db.execute(
      'INSERT INTO Complaint_Status (complaint_id, status, notes) VALUES (?, ?, ?)',
      [id, status, note || 'Status updated']
    );

    res.status(200).json({ message: 'Status updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error updating status', error: err.message });
  }
};

exports.assignComplaint = async (req, res) => {
    try {
      const { id } = req.params;
      const { department_id } = req.body;
      
      await db.execute(
        'INSERT INTO Complaint_Assignment (complaint_id, department_id) VALUES (?, ?)',
        [id, department_id]
      );
  
      await db.execute("UPDATE Complaints SET status = 'Under Investigation' WHERE complaint_id = ?", [id]);
      await db.execute(
        "INSERT INTO Complaint_Status (complaint_id, status, notes) VALUES (?, ?, ?)",
        [id, 'Under Investigation', 'Assigned to department']
      );
  
      res.status(200).json({ message: 'Complaint assigned successfully' });
    } catch (err) {
      res.status(500).json({ message: 'Error assigning complaint', error: err.message });
    }
  };
