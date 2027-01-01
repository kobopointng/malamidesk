import { createClient, type Client } from '@libsql/client';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const g = globalThis as unknown as { __malamiDb?: Promise<Client> };

async function open() {
  const url = process.env.TURSO_DATABASE_URL;
  let client: Client;
  if (url) client = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });
  else {
    // Vercel wipes local files, so refuse to start instead of quietly losing supporters.
    if (process.env.VERCEL) throw new Error('TURSO_DATABASE_URL is not set');
    const dir = path.resolve(/* turbopackIgnore: true */ process.env.DATA_DIR || './data');
    mkdirSync(dir, { recursive: true });
    client = createClient({ url: pathToFileURL(path.join(dir, 'supporters.db')).href });
  }
  await client.batch([
    `CREATE TABLE IF NOT EXISTS supporters(
      id INTEGER PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL UNIQUE, lga TEXT NOT NULL,
      ward TEXT NOT NULL DEFAULT '', role TEXT NOT NULL, show_name INTEGER NOT NULL DEFAULT 0,
      consent_at TEXT NOT NULL, created_at TEXT NOT NULL)`,
    'CREATE INDEX IF NOT EXISTS by_lga ON supporters(lga)',
  ], 'write');
  return client;
}
/** Turso online when TURSO_DATABASE_URL is set, otherwise a file in DATA_DIR. */
export function db() {
  return (g.__malamiDb ??= open().catch((e) => { g.__malamiDb = undefined; throw e; }));
}
export function unavailable(e: unknown) {
  console.error('Supporter database:', e instanceof Error ? e.message : e);
  return Response.json({ error: 'Registration is not available right now. Please try again later.' }, { status: 503 });
}
