const mysql = require('mysql2');

const myConnectionString = "mysql://netuser:netpass@localhost:3306/testdb3";
const connection = mysql.createPool({
    uri: myConnectionString,
});

module.exports = connection;

// ei yhteyttä