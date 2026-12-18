import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from './schema'

const globalForDb = globalThis as typeof globalThis & { pgPool?: Pool }

function getDatabaseUrl() {
  const value = process.env.DATABASE_URL
  if (!value) return undefined

  const url = new URL(value)
  if (!url.searchParams.has('sslmode')) url.searchParams.set('sslmode', 'require')
  return url.toString()
}

export const pool = globalForDb.pgPool ?? new Pool({ connectionString: getDatabaseUrl() })
if (process.env.NODE_ENV !== 'production') globalForDb.pgPool = pool

export const db = drizzle(pool, { schema })
