const bcrypt = require('bcryptjs');
// const db = require('./database');

const username = "alice123";
const fname = "alice";
const password = "ExamplePassword";
const hash = bcrypt.hashSync(password, 10);

/*
function createUser(callback) {
    return db.query(
        'INSERT INTO `user` (`username`, `fname`, `password`) VALUES (?, ?, ?)',
        [username, fname, hash],
        callback
    );
}
*/

console.log(`INSERT INTO user (username, fname, password) VALUES ('${username}', '${fname}', '${hash}');`);