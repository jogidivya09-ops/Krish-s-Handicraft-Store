const mysql = require('mysql2');
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '@divya@123!',
    database: 'book_shop',
});
module.exports = pool.promise();