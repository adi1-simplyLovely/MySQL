const pool = require('./db')

async function main() {
    try {
        await pool.query(
            `CREATE TABLE IF NOT EXISTS students (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                age INT,
                email VARCHAR(255) UNIQUE
            )`
        );
        console.log('Table created!')

        const [inserted] = await pool.query(
            `INSERT INTO students (name, age, email) 
            VALUES ('Yash', 21, 'yash@mail.com')
            ON DUPLICATE KEY UPDATE name = VALUES(name), age = VALUES(age)`
        );
        console.log('Upserted! Affected rows:', inserted.affectedRows);
        // SELECT (Read)
        const [rows] = await pool.query('SELECT * FROM students');
        console.table(rows);
        // UPDATE
        await pool.query(`UPDATE students SET age = 23 WHERE name = 'Yash'`);
        const [updated] = await pool.query(`SELECT * FROM students WHERE name = 'Yash'`);
        console.log('After update:', updated[0]);
        // DELETE
        await pool.query(`DELETE FROM students WHERE name = 'Yash'`);
        console.log('Deleted Yash');

    } catch (err) {
        console.error('Error:, err.message');
    } finally {
        await pool.end();
        console.log("Disconnected");
    }
}
main();