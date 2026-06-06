/*
  Warnings:

  - You are about to drop the column `active` on the `Listing` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Listing" DROP COLUMN "active",
ADD COLUMN     "statusId" INTEGER NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "ListingStatus" (
    "id" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "ListingStatus_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Listing" ADD CONSTRAINT "Listing_statusId_fkey" FOREIGN KEY ("statusId") REFERENCES "ListingStatus"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
