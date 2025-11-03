const jwt = require('jsonwebtoken');
const { Employee } = require('../models');
const { Op } = require('sequelize');


exports.register = async (req, res) => {
try {
const { email, password, name } = req.body;
if (!email || !password || !name) return res.status(400).json({ message: 'name, email, password required' });


const exists = await Employee.scope('withPassword').findOne({ where: { email: { [Op.eq]: email } } });
if (exists) return res.status(409).json({ message: 'Email already in use' });


const employee = await Employee.create({ email, password, name });
res.status(201).json({ message: 'Registered', employee });
} catch (e) {
res.status(500).json({ message: 'Server error', error: e.message });
}
};

exports.login = async (req, res) => {
try {
const { email, password } = req.body;
if (!email || !password) return res.status(400).json({ message: 'email and password required' });


const employee = await Employee.scope('withPassword').findOne({ where: { email } });
if (!employee) return res.status(401).json({ message: 'Invalid credentials' });


const ok = await employee.comparePassword(password);
if (!ok) return res.status(401).json({ message: 'Invalid credentials' });


const token = jwt.sign({ id: employee.id }, process.env.JWT_SECRET, { expiresIn: process.env.TOKEN_EXPIRES_IN || '2h' });


// Return safe employee data
const safe = await Employee.findByPk(employee.id);
res.json({ message: 'Login successful', token, employee: safe });
} catch (e) {
res.status(500).json({ message: 'Server error', error: e.message });
}
};