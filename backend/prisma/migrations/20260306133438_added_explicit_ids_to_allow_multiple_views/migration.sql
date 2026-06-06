/*
  Warnings:

  - The primary key for the `ViewedListings` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `WatchedListings` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- AlterTable
ALTER TABLE "ViewedListings" DROP CONSTRAINT "ViewedListings_pkey",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "ViewedListings_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "WatchedListings" DROP CONSTRAINT "WatchedListings_pkey",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "WatchedListings_pkey" PRIMARY KEY ("id");
