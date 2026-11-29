require('dotenv').config({ quiet: true });
const { Sequelize } = require('sequelize');
const sequelize = new Sequelize(process.env.DB_NAME || 'railway', process.env.DB_USER || 'root', process.env.DB_PASSWORD || '', {
 host: process.env.DB_HOST || '127.0.0.1', port: Number(process.env.DB_PORT || 3306), dialect: 'mysql', logging: false,
 pool: { max: 5, min: 0, acquire: 30000, idle: 10000 },
 dialectOptions: { connectTimeout: 10000, ...(process.env.DB_SSL === 'true' ? { ssl: { rejectUnauthorized: true } } : {}) }
});
module.exports = sequelize;
