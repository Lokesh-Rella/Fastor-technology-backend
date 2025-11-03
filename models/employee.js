const bcrypt = require('bcrypt');


module.exports = (sequelize, DataTypes) => {
    const Employee = sequelize.define('Employee', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        email: { type: DataTypes.STRING, unique: true, allowNull: false, validate: { isEmail: true } },
        password: { type: DataTypes.STRING, allowNull: false },
        name: { type: DataTypes.STRING, allowNull: false },
    }, {
        tableName: 'employees',
        hooks: {
            beforeCreate: async (emp) => {
                if (emp.password) emp.password = await bcrypt.hash(emp.password, 10);
            },
            beforeUpdate: async (emp) => {
                if (emp.changed('password')) emp.password = await bcrypt.hash(emp.password, 10);
            }
        },
        defaultScope: { attributes: { exclude: ['password'] } },
        scopes: {
            withPassword: { attributes: { include: ['password'] } },
        }
    });

    Employee.prototype.comparePassword = function (plain) {
        return bcrypt.compare(plain, this.getDataValue('password'));
    };


    return Employee;
};