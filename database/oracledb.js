const oracleDb = require('oracledb');
require('dotenv').config();

const dbConfig = {
    user: process.env.ORACLE_USER,
    password: process.env.ORACLE_PASSWORD,
    connectString: process.env.ORACLE_CONNECT_STRING,
}

const getConnection = async () => {
    return await oracleDb.getConnection(dbConfig);

};

module.exports = getConnection;