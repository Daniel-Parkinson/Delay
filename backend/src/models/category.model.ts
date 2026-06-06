import { prisma } from "../database.ts";
import type { TokenDetails } from "../interfaces/token-details.interface.ts";

export const CategoryModel = {
    all: async () => {
        return await prisma.category.findMany();
    },
    id: async (id: number) => {
        return await prisma.category.findUnique({
            where: {
                id: id
            }
        })
    }
};