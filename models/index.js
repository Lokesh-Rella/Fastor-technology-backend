const Sequelize = require('sequelize');
const sequelize = require('../config/database');


const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;


db.Employee = require('./employee')(sequelize, Sequelize.DataTypes);
db.Enquiry = require('./enquiry')(sequelize, Sequelize.DataTypes);


// Associations
// Employee 1..n Enquiry (via counselorId)
db.Employee.hasMany(db.Enquiry, { foreignKey: 'counselorId' });
db.Enquiry.belongsTo(db.Employee, { foreignKey: 'counselorId' });


module.exports = db;