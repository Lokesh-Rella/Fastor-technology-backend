const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');


dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;


// Middlewares
app.use(express.json());
app.use(cors());


// DB init
const db = require('./models');

// Routes
app.get('/', (_, res) => res.send('CRM API is running.'));
app.use('/api/employees', require('./routes/employeeRoutes'));
app.use('/api/enquiries', require('./routes/enquiryRoutes'));


// Global error handler (last)
app.use((err, req, res, next) => {
console.error('Unhandled Error:', err);
res.status(err.status || 500).json({ message: err.message || 'Server error' });
});


(async () => {
await db.sequelize.sync(); // use { force:true } for dev reset
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
})();