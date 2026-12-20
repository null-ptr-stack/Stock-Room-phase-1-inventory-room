require("dotenv").config();
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function testStaffSiteIsolation() {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const now = new Date();

    // Create two companies
    await client.query(
      `INSERT INTO "Company"
       ("id", "name", "isActive", "createdAt", "updatedAt")
       VALUES
       ('company-A', 'Company A', true, $1, $1),
       ('company-B', 'Company B', true, $1, $1)`,
      [now]
    );

    // Create staff belonging to Company A
    await client.query(
      `INSERT INTO "Staff"
       ("id", "name", "email", "password", "role",
        "companyId", "createdAt", "updatedAt")
       VALUES
       ('staff-A', 'Test Staff', 'staff-test@example.com',
        'test-hash', 'STORE_STAFF', 'company-A', $1, $1)`,
      [now]
    );

    // Create sites in both companies
    await client.query(
      `INSERT INTO "Site"
       ("id", "name", "code", "companyId", "createdAt")
       VALUES
       ('site-A', 'Site A', 'SITE-A', 'company-A', $1),
       ('site-B', 'Site B', 'SITE-B', 'company-B', $1)`,
      [now]
    );

    // Test 1: Same-company assignment should succeed
    await client.query(
      `INSERT INTO "StaffSite"
       ("id", "staffId", "siteId", "companyId")
       VALUES ('assignment-A', 'staff-A', 'site-A', 'company-A')`
    );

    console.log("PASS: Staff assigned to own company site.");

    // Test 2: Cross-company assignment should fail
    await client.query("SAVEPOINT cross_company_test");

    try {
      await client.query(
        `INSERT INTO "StaffSite"
         ("id", "staffId", "siteId", "companyId")
         VALUES ('assignment-B', 'staff-A', 'site-B', 'company-B')`
      );

      throw new Error("FAIL: Cross-company assignment was accepted.");
    } catch (error) {
      if (error.code === "23503") {
        console.log("PASS: Cross-company assignment rejected.");
      } else {
        throw error;
      }
    }

    await client.query("ROLLBACK TO SAVEPOINT cross_company_test");

    console.log("All isolation tests completed.");
  } catch (error) {
    console.error("TEST ERROR:", error.message);
  } finally {
    await client.query("ROLLBACK");
    client.release();
    await pool.end();
  }
}

testStaffSiteIsolation();