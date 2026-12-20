require("dotenv").config();
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function testUniqueItemCode() {
  const client = await pool.connect();

  try {
    const companyA = "company-test-A";
    const companyB = "company-test-B";
    const now = new Date();

    // Create two test companies
    await client.query(
      `INSERT INTO "Company" ("id", "name", "isActive", "createdAt", "updatedAt")
       VALUES ($1, $2, true, $3, $3), ($4, $5, true, $3, $3)`,
      [companyA, "Test Company A", now, companyB, "Test Company B"]
    );

    // Test 1: First item code in Company A
    await client.query(
      `INSERT INTO "Item" ("id", "code", "name", "companyId", "createdAt", "updatedAt")
       VALUES ($1, 'MED001', 'Test Medicine', $2, $3, $3)`,
      ["item-test-1", companyA, now]
    );

    console.log("PASS: First item code accepted.");

    // Test 2: Duplicate code in Company A
    try {
      await client.query(
        `INSERT INTO "Item" ("id", "code", "name", "companyId", "createdAt", "updatedAt")
         VALUES ($1, 'MED001', 'Duplicate Medicine', $2, $3, $3)`,
        ["item-test-2", companyA, now]
      );

      console.log("FAIL: Duplicate item code was accepted.");
    } catch (error) {
      if (error.code === "23505") {
        console.log("PASS: Duplicate item code rejected.");
      } else {
        throw error;
      }
    }

    // Test 3: Same code in Company B
    await client.query(
      `INSERT INTO "Item" ("id", "code", "name", "companyId", "createdAt", "updatedAt")
       VALUES ($1, 'MED001', 'Medicine in Company B', $2, $3, $3)`,
      ["item-test-3", companyB, now]
    );

    console.log("PASS: Same item code accepted in another company.");

    // Remove test records
    await client.query(
      `DELETE FROM "Item" WHERE "id" IN ($1, $2)`,
      ["item-test-1", "item-test-3"]
    );

    await client.query(
      `DELETE FROM "Company" WHERE "id" IN ($1, $2)`,
      [companyA, companyB]
    );

    console.log("Test completed successfully.");
  } catch (error) {
    console.error("TEST ERROR:", error.message);
  } finally {
    client.release();
    await pool.end();
  }
}

testUniqueItemCode();