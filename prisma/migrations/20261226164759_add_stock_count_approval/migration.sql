-- CreateEnum
CREATE TYPE "CountStatus" AS ENUM ('NO_DIFFERENCE', 'PENDING', 'APPROVED', 'REJECTED');

-- CreateTable
CREATE TABLE "StockCount" (
    "id" TEXT NOT NULL,
    "itemId" TEXT NOT NULL,
    "siteId" TEXT NOT NULL,
    "countedQuantity" INTEGER NOT NULL,
    "systemQuantity" INTEGER NOT NULL,
    "difference" INTEGER NOT NULL,
    "status" "CountStatus" NOT NULL DEFAULT 'PENDING',
    "countedById" TEXT NOT NULL,
    "approvedById" TEXT,
    "countedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "approvedAt" TIMESTAMP(3),
    "approvalNote" TEXT,

    CONSTRAINT "StockCount_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "StockCount_itemId_siteId_idx" ON "StockCount"("itemId", "siteId");

-- CreateIndex
CREATE INDEX "StockCount_status_countedAt_idx" ON "StockCount"("status", "countedAt");

-- AddForeignKey
ALTER TABLE "StockCount" ADD CONSTRAINT "StockCount_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "Item"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StockCount" ADD CONSTRAINT "StockCount_siteId_fkey" FOREIGN KEY ("siteId") REFERENCES "Site"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
