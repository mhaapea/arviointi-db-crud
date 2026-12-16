const mysql = require('mysql2');

const myConnectionString = "mysql://netuser:netpass@localhost:3306/arviointi";
const connection = mysql.createPool({
    uri: myConnectionString,
});

module.exports = connection;

// ei yhteyttä