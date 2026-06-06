import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "generated/prisma/client.ts";

const connectionString = `${process.env.DATABASE_URL}`;

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    await prisma.listingStatus.createMany({
        data: [
            { id: 0, name: "Draft", description: "An unpublished listing, only you can see this" },
            { id: 1, name: "Active", description: "This listing is live" },
            { id: 2, name: "Sold", description: "This item has been sold" }
        ],
        skipDuplicates: true,
    });

    await prisma.category.createMany({
        data: [
            { id: 1, name: "Acoustic Guitars", imageBytes: null, imageMimeType: null },
            { id: 2, name: "Electric Guitars", imageBytes: null, imageMimeType: null },
            { id: 3, name: "Bass Guitars", imageBytes: null, imageMimeType: null },
            { id: 4, name: "Amplifiers", imageBytes: null, imageMimeType: null },
            { id: 5, name: "Pedals", imageBytes: null, imageMimeType: null },
            { id: 6, name: "Percussion", imageBytes: null, imageMimeType: null },
            { id: 7, name: "Synthesizers", imageBytes: null, imageMimeType: null },
            { id: 8, name: "Microphones", imageBytes: null, imageMimeType: null },
            
        ],
        skipDuplicates: true,
    });

    await prisma.orderLineStatus.createMany({
        data: [
            { id: 0, name: "New" },
            { id: 1, name: "Sent" },
            { id: 2, name: "Delivered" },        
        ],
        skipDuplicates: true,
    });
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });