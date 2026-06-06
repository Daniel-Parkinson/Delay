/*
  Warnings:

  - You are about to alter the column `postageCost` on the `Listing` table. The data in that column could be lost. The data in that column will be cast from `Money` to `Decimal(12,2)`.

*/
-- AlterTable
ALTER TABLE "Listing" ALTER COLUMN "postageCost" SET DATA TYPE DECIMAL(12,2);
