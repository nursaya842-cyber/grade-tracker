const { Client } = require('pg');
require('dotenv').config({ path: '.env.local' });

async function createPerformanceTables() {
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

        console.log("Creating attendance_records table...");
        await client.query(`
            CREATE TABLE IF NOT EXISTS attendance_records (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                student_id UUID REFERENCES student_profiles(id) ON DELETE CASCADE,
                date DATE NOT NULL DEFAULT CURRENT_DATE,
                subject TEXT NOT NULL,
                status TEXT CHECK (status IN ('present', 'absent', 'late')) NOT NULL,
                created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
            );
        `);

        console.log("Creating grades table...");
        await client.query(`
            CREATE TABLE IF NOT EXISTS grades (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                student_id UUID REFERENCES student_profiles(id) ON DELETE CASCADE,
                subject TEXT NOT NULL,
                grade INTEGER NOT NULL,
                date DATE NOT NULL DEFAULT CURRENT_DATE,
                semester TEXT,
                created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
            );
        `);

        console.log("Tables created successfully.");

    } catch (err) {
        console.error("Error setting up performance tables:", err);
    } finally {
        await client.end();
    }
}

createPerformanceTables();
