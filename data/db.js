const mysql = require('mysql2')
// preparo il db.js 
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'restaurant'
});

connection.connect((err) => {
  if(err) throw err; 
  console.log('Connected to MySQL')
});

module.exports = connection