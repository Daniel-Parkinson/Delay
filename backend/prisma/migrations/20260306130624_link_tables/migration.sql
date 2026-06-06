/*
  Warnings:

  - You are about to drop the `ViewedListings` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `WatchedListings` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "ViewedListings" DROP CONSTRAINT "ViewedListings_listingId_fkey";

-- DropForeignKey
ALTER TABLE "ViewedListings" DROP CONSTRAINT "ViewedListings_userId_fkey";

-- DropForeignKey
ALTER TABLE "WatchedListings" DROP CONSTRAINT "WatchedListings_listingId_fkey";

-- DropForeignKey
ALTER TABLE "WatchedListings" DROP CONSTRAINT "WatchedListings_userId_fkey";

-- DropTable
DROP TABLE "ViewedListings";

-- DropTable
DROP TABLE "WatchedListings";

-- CreateTable
CREATE TABLE "_watching" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_watching_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_watching_B_index" ON "_watching"("B");

-- AddForeignKey
ALTER TABLE "_watching" ADD CONSTRAINT "_watching_A_fkey" FOREIGN KEY ("A") REFERENCES "Listing"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_watching" ADD CONSTRAINT "_watching_B_fkey" FOREIGN KEY ("B") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
