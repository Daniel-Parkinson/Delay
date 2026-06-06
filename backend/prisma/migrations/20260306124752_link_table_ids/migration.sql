/*
  Warnings:

  - The primary key for the `ViewedListings` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `ViewedListings` table. All the data in the column will be lost.
  - The primary key for the `WatchedListings` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `WatchedListings` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "ViewedListings" DROP CONSTRAINT "ViewedListings_pkey",
DROP COLUMN "id",
ADD CONSTRAINT "ViewedListings_pkey" PRIMARY KEY ("userId", "listingId");

-- AlterTable
ALTER TABLE "WatchedListings" DROP CONSTRAINT "WatchedListings_pkey",
DROP COLUMN "id",
ADD CONSTRAINT "WatchedListings_pkey" PRIMARY KEY ("userId", "listingId");
