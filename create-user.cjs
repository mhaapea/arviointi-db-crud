const bcrypt = require('bcryptjs');
// const db = require('./database');

const username = "alice123";
const fname = "alice";
const password = "ExamplePassword";
const hash = bcrypt.hashSync(password, 10);

// model esimerkin pohjalta en testannut onko toimiva
function createUser(callback) {
    return db.query(
        'INSERT INTO user (username, fname, password) VALUES (?, ?, ?)',
        [user.username, user.fname, user.hash],
        callback
    );
}


// console.log(`INSERT INTO user (username, fname, password) VALUES ('${username}', '${fname}', '${hash}');`);