
const sql = require("mssql/msnodesqlv8");
require("dotenv").config();

const config = {
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,

    driver: "msnodesqlv8",

    options: {
        trustedConnection: true,
        trustServerCertificate: true
    },

    connectionString:
        `Driver={ODBC Driver 18 for SQL Server};Server=${process.env.DB_SERVER};Database=${process.env.DB_DATABASE};Trusted_Connection=Yes;TrustServerCertificate=Yes;`
};

const poolPromise = new sql.ConnectionPool(config)
    .connect()
    .then((pool) => {
        console.log("SQL Server Connected Successfully");
        return pool;
    })
    .catch((error) => {
        console.log("Database Connection Failed:", error.message);
        throw error;
    });

module.exports = { sql, poolPromise };

  