/*
  Warnings:

  - Added the required column `imageBytes` to the `Category` table without a default value. This is not possible if the table is not empty.
  - Added the required column `imageMimeType` to the `Category` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Category" ADD COLUMN     "imageBytes" BYTEA NOT NULL,
ADD COLUMN     "imageMimeType" TEXT NOT NULL;
