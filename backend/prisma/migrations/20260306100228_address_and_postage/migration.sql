/*
  Warnings:

  - Added the required column `hasCollection` to the `Listing` table without a default value. This is not possible if the table is not empty.
  - Added the required column `hasDelivery` to the `Listing` table without a default value. This is not possible if the table is not empty.
  - Added the required column `postageCost` to the `Listing` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Listing" ADD COLUMN     "hasCollection" BOOLEAN NOT NULL,
ADD COLUMN     "hasDelivery" BOOLEAN NOT NULL,
ADD COLUMN     "postageCost" MONEY NOT NULL;

-- AlterTable
ALTER TABLE "Users" ADD COLUMN     "addressId" INTEGER;

-- CreateTable
CREATE TABLE "Address" (
    "id" SERIAL NOT NULL,
    "number" INTEGER,
    "name" INTEGER,
    "street" TEXT NOT NULL,
    "town" TEXT NOT NULL,
    "locality" TEXT NOT NULL,
    "postcode" TEXT NOT NULL,
    "Country" TEXT NOT NULL,

    CONSTRAINT "Address_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Users" ADD CONSTRAINT "Users_addressId_fkey" FOREIGN KEY ("addressId") REFERENCES "Address"("id") ON DELETE SET NULL ON UPDATE CASCADE;
