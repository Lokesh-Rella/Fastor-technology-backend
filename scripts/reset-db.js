require('dotenv').config();
const db = require('../models');


(async () => {
await db.sequelize.sync({ force: true });
console.log('Database reset complete.');
process.exit(0);
})();