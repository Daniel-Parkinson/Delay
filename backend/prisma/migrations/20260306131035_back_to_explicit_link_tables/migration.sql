/*
  Warnings:

  - You are about to drop the `_watching` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_watching" DROP CONSTRAINT "_watching_A_fkey";

-- DropForeignKey
ALTER TABLE "_watching" DROP CONSTRAINT "_watching_B_fkey";

-- DropTable
DROP TABLE "_watching";

-- CreateTable
CREATE TABLE "WatchedListings" (
    "userId" INTEGER NOT NULL,
    "listingId" INTEGER NOT NULL,
    "watchedDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "WatchedListings_pkey" PRIMARY KEY ("userId","listingId")
);

-- CreateTable
CREATE TABLE "ViewedListings" (
    "userId" INTEGER NOT NULL,
    "listingId" INTEGER NOT NULL,
    "viewedDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ViewedListings_pkey" PRIMARY KEY ("userId","listingId")
);

-- AddForeignKey
ALTER TABLE "WatchedListings" ADD CONSTRAINT "WatchedListings_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WatchedListings" ADD CONSTRAINT "WatchedListings_listingId_fkey" FOREIGN KEY ("listingId") REFERENCES "Listing"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ViewedListings" ADD CONSTRAINT "ViewedListings_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ViewedListings" ADD CONSTRAINT "ViewedListings_listingId_fkey" FOREIGN KEY ("listingId") REFERENCES "Listing"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
