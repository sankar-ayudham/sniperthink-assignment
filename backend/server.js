const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post('/api/interest', (req, res) => {
    const { name, email, selectedStep } = req.body;

    // Validate inputs
    if (!name || !email || !selectedStep) {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    // Simulate network delay for frontend loading state (1.5 seconds)
    setTimeout(() => {
        // Randomize a 10% chance of error to demonstrate error handling
        if (Math.random() < 0.1) {
            return res.status(500).json({ error: 'Server error. Please try again.' });
        }
        
        console.log(`New Interest Logged: ${name} (${email}) - Step: ${selectedStep}`);
        res.status(200).json({ message: 'Success! We will be in touch soon.' });
    }, 1500);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});