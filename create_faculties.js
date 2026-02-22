const { Client } = require('pg');
require('dotenv').config({ path: '.env.local' });

async function createFacultiesTable() {
    let connString = process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_URL;
    // Remove query params to avoid parsing issues
    connString = connString.split('?')[0];

    const client = new Client({
        connectionString: connString,
        ssl: {
            rejectUnauthorized: false
        }
    });

    try {
        await client.connect();

        console.log("Creating faculties table...");
        await client.query(`
            CREATE TABLE IF NOT EXISTS faculties (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                name TEXT NOT NULL UNIQUE,
                description TEXT,
                created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
            );
        `);
        console.log("Faculties table created successfully.");

        // Add initial faculties
        console.log("Inserting default faculties...");
        await client.query(`
            INSERT INTO faculties (name, description)
            VALUES 
                ('IT', 'Information Technology and Computer Science'),
                ('Business', 'Business Administration and Management'),
                ('Law', 'Law and Jurisprudence'),
                ('General', 'General Studies')
            ON CONFLICT (name) DO NOTHING;
        `);
        console.log("Default faculties inserted successfully.");

    } catch (err) {
        console.error("Error setting up faculties table:", err);
    } finally {
        await client.end();
    }
}

createFacultiesTable();
