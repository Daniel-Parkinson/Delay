-- CreateTable
CREATE TABLE "ListingImage" (
    "id" SERIAL NOT NULL,
    "main" BOOLEAN NOT NULL DEFAULT false,
    "content" BYTEA NOT NULL,
    "listingId" INTEGER NOT NULL,

    CONSTRAINT "ListingImage_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "ListingImage" ADD CONSTRAINT "ListingImage_listingId_fkey" FOREIGN KEY ("listingId") REFERENCES "Listing"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
