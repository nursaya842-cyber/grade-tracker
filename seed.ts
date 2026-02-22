import { Client } from 'pg';
import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env', override: false });

async function seed() {
    const connectionString = process.env.POSTGRES_URL;

    if (!connectionString) {
        console.error('Missing POSTGRES_URL in environment');
        process.exit(1);
    }

    const client = new Client({
        connectionString,
        ssl: {
            rejectUnauthorized: false
        }
    });

    try {
        await client.connect();
        console.log('Connected to the database');

        const sqlPath = path.join(process.cwd(), 'seed.sql');
        const sqlFile = fs.readFileSync(sqlPath, 'utf8');

        console.log('Running seed.sql...');
        await client.query(sqlFile);

        console.log('Seed completed successfully!');
    } catch (error) {
        console.error('Error seeding database:', error);
    } finally {
        await client.end();
    }
}

seed();
