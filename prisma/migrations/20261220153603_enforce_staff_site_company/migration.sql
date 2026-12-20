/*
  Warnings:

  - A unique constraint covering the columns `[id,companyId]` on the table `Site` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id,companyId]` on the table `Staff` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `companyId` to the `StaffSite` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "StaffSite" DROP CONSTRAINT "StaffSite_siteId_fkey";

-- DropForeignKey
ALTER TABLE "StaffSite" DROP CONSTRAINT "StaffSite_staffId_fkey";

-- AlterTable
ALTER TABLE "StaffSite" ADD COLUMN     "companyId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Site_id_companyId_key" ON "Site"("id", "companyId");

-- CreateIndex
CREATE UNIQUE INDEX "Staff_id_companyId_key" ON "Staff"("id", "companyId");

-- AddForeignKey
ALTER TABLE "StaffSite" ADD CONSTRAINT "StaffSite_staffId_companyId_fkey" FOREIGN KEY ("staffId", "companyId") REFERENCES "Staff"("id", "companyId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StaffSite" ADD CONSTRAINT "StaffSite_siteId_companyId_fkey" FOREIGN KEY ("siteId", "companyId") REFERENCES "Site"("id", "companyId") ON DELETE RESTRICT ON UPDATE CASCADE;
