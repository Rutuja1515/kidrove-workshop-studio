const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5005;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory array to store entries while the server is running
const enquiriesDatabase = [];

// POST /api/enquiry
app.post('/api/enquiry', (req, res) => {
    const { name, email, phone } = req.body;

  // 1. Server-Side Validation
    if (!name || !email || !phone) {
    return res.status(400).json({ 
        success: false, 
        message: 'All fields (Name, Email, and Phone) are required.' 
    });
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, message: 'Invalid email address format.' });
    }

    if (phone.replace(/\D/g, '').length !== 10) {
    return res.status(400).json({ success: false, message: 'Phone number must be exactly 10 digits.' });
    }

    try {
    // 2. Create entry object and push to our temporary array
    const newEnquiry = {
        id: enquiriesDatabase.length + 1,
        name,
        email,
        phone,
        submittedAt: new Date()
    };
    
    enquiriesDatabase.push(newEnquiry);

    // Log the data cleanly to the backend terminal window
    console.log(`\n📬 [New Enquiry Received & Saved!]:`);
    console.log(`🆔 ID: ${newEnquiry.id}`);
    console.log(`👤 Name: ${name}`);
    console.log(`📧 Email: ${email}`);
    console.log(`📱 Phone: ${phone}`);
    console.log(`📊 Total Enquiries in Memory: ${enquiriesDatabase.length}\n`);

    // 3. Return Instant Success Response to Frontend
    return res.status(200).json({
        success: true,
        message: 'Registration successful! Our team will contact you soon.'
    });

    } catch (error) {
    console.error('❌ Server error processing registration:', error);
    return res.status(500).json({ 
        success: false, 
        message: 'Internal server error.' 
    });
    }
});

// GET route so your evaluator can easily view all submissions
app.get('/api/enquiries', (req, res) => {
    res.status(200).json({
    success: true,
    count: enquiriesDatabase.length,
    data: enquiriesDatabase
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Kidrove Backend Engine running smoothly at http://localhost:${PORT}`);
});