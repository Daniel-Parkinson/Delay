/*
  Warnings:

  - You are about to drop the column `Country` on the `Address` table. All the data in the column will be lost.
  - Added the required column `country` to the `Address` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Address" DROP COLUMN "Country",
ADD COLUMN     "country" TEXT NOT NULL;
