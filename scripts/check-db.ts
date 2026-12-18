import "dotenv/config";
import assert from "node:assert/strict";
import { getDb } from "../src/lib/db";

async function main() {
  const db = getDb();

  try {
    const rows = await db.$queryRaw<
      Array<{ value: number }>
    >`SELECT 1 AS value`;
    assert.equal(rows[0]?.value, 1);

    await db.$transaction(async (tx) => {
      await tx.$executeRaw`CREATE TEMPORARY TABLE decilog_connection_check (value TEXT NOT NULL) ON COMMIT DROP`;
      await tx.$executeRaw`INSERT INTO decilog_connection_check (value) VALUES (${"connected"})`;
      const saved = await tx.$queryRaw<
        Array<{ value: string }>
      >`SELECT value FROM decilog_connection_check`;
      assert.equal(saved[0]?.value, "connected");
    });

    console.log(
      "Database check passed: connection, query, and transactional read/write.",
    );
  } finally {
    await db.$disconnect();
  }
}

main().catch(() => {
  // Avoid printing connection strings or credentials in diagnostic output.
  console.error(
    "Database check failed. Check DATABASE_URL and database availability.",
  );
  process.exitCode = 1;
});
