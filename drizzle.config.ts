import { Config } from 'drizzle-kit'

export default {
    schema: "./src/modules/database/schemas.ts",
    out: "./drizzle",
    dialect: "postgresql",
    dbCredentials: {
        host: process.env.SUPABASE_HOSTNAME!,
        port: Number(process.env.SUPABASE_PORT),
        user: process.env.SUPABASE_USER!,
        password: process.env.SUPABASE_PASSWORD!,
        database: process.env.SUPABASE_DB!,
        ssl: {
            rejectUnauthorized: false,
        }
    },
} satisfies Config;