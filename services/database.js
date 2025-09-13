const {Pool} = require('pg')
const pool = new Pool({
    host: 'localhost',
    database: 'Db',
    port: 5432
})

module.exports = {
    pool
}