const { Client } = require('pg');
require('dotenv').config({ path: '.env.local' });

async function createSubjectsTable() {
    let connString = process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_URL;
    connString = connString.split('?')[0];

    const client = new Client({
        connectionString: connString,
        ssl: {
            rejectUnauthorized: false
        }
    });

    try {
        await client.connect();

        console.log("Creating subjects table...");
        await client.query(`
            CREATE TABLE IF NOT EXISTS subjects (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                name TEXT NOT NULL UNIQUE,
                code TEXT NOT NULL UNIQUE,
                faculty_id UUID REFERENCES faculties(id) ON DELETE SET NULL,
                description TEXT,
                created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
            );
        `);
        console.log("Subjects table created successfully.");

        // Get faculty IDs for initial data
        const faculties = await client.query(`SELECT id, name FROM faculties`);
        const itFaculty = faculties.rows.find(f => f.name === 'IT');
        const bizFaculty = faculties.rows.find(f => f.name === 'Business');

        if (itFaculty) {
            console.log("Inserting default subjects for IT...");
            await client.query(`
                INSERT INTO subjects (name, code, faculty_id, description)
                VALUES 
                    ('Algorithms and Data Structures', 'CS102', $1, 'Core computer science course'),
                    ('Database Systems', 'CS201', $1, 'Relational databases and SQL'),
                    ('Web Development', 'CS301', $1, 'Modern web technologies')
                ON CONFLICT (code) DO NOTHING;
            `, [itFaculty.id]);
        }

        if (bizFaculty) {
            console.log("Inserting default subjects for Business...");
            await client.query(`
                INSERT INTO subjects (name, code, faculty_id, description)
                VALUES 
                    ('Principles of Management', 'MGMT101', $1, 'Intro to management'),
                    ('Microeconomics', 'ECON101', $1, 'Basic economic principles')
                ON CONFLICT (code) DO NOTHING;
            `, [bizFaculty.id]);
        }

        console.log("Default subjects inserted successfully.");

    } catch (err) {
        console.error("Error setting up subjects table:", err);
    } finally {
        await client.end();
    }
}

createSubjectsTable();
