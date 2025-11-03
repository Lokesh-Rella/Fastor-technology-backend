const { Enquiry } = require('../models');
const { Op } = require('sequelize');


exports.submitPublic = async (req, res) => {
try {
const { name, email, courseInterest } = req.body;
if (!name || !email || !courseInterest) return res.status(400).json({ message: 'name, email, courseInterest required' });


const enquiry = await Enquiry.create({ name, email, courseInterest, claimed: false, counselorId: null });
res.status(201).json({ message: 'Enquiry submitted', enquiry });
} catch (e) {
res.status(500).json({ message: 'Server error', error: e.message });
}
};


exports.getPublic = async (req, res) => {
try {
const items = await Enquiry.findAll({ where: { [Op.or]: [{ claimed: false }, { counselorId: null }] }, order: [['id', 'DESC']] });
res.json(items);
} catch (e) {
res.status(500).json({ message: 'Server error', error: e.message });
}
};
exports.getPrivate = async (req, res) => {
try {
const items = await Enquiry.findAll({ where: { counselorId: req.user }, order: [['id', 'DESC']] });
res.json(items);
} catch (e) {
res.status(500).json({ message: 'Server error', error: e.message });
}
};


exports.claim = async (req, res) => {
try {
const id = req.params.id;
const enquiry = await Enquiry.findByPk(id);
if (!enquiry) return res.status(404).json({ message: 'Enquiry not found' });
if (enquiry.claimed === true) return res.status(409).json({ message: 'This lead has already been claimed.' });


enquiry.claimed = true;
enquiry.counselorId = req.user;
await enquiry.save();


res.json({ message: 'Lead claimed successfully', enquiry });
} catch (e) {
res.status(500).json({ message: 'Server error', error: e.message });
}
};