import { prisma } from "../database.ts";
import type { TokenDetails } from "../interfaces/token-details.interface.ts";

export const BasketModel = {
    add: async (token: TokenDetails, listingId: number) => {
        let user = await prisma.user.findUnique({
            where: {
                googleId: token.googleId
            }
        })

        const existingItem = await prisma.basketListings.findFirst({
            where: {
                userId: user.id,
                listingId: listingId
            }
        })

        if (existingItem) {
            return;
        }

        await prisma.basketListings.create({
            data: {
                userId: user.id,
                listingId: listingId
            }
        })
    },
    remove: async (token: TokenDetails, listingId: number) => {
        let user = await prisma.user.findUnique({
            where: {
                googleId: token.googleId
            }
        })

        await prisma.basketListings.deleteMany({
            where: {
                userId: user.id,
                listingId: listingId
            }
        })
    },
};