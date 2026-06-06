/*
  Warnings:

  - You are about to drop the `OrderlineLineStatus` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "OrderLine" DROP CONSTRAINT "OrderLine_statusId_fkey";

-- DropTable
DROP TABLE "OrderlineLineStatus";

-- CreateTable
CREATE TABLE "OrderLineStatus" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "OrderLineStatus_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "OrderLine" ADD CONSTRAINT "OrderLine_statusId_fkey" FOREIGN KEY ("statusId") REFERENCES "OrderLineStatus"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
