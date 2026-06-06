import { prisma } from "../database.ts";
import type { TokenDetails } from "../interfaces/token-details.interface.ts";

export const WatchingModel = {
    create: async (token: TokenDetails, listingId: number) => {
        let user = await prisma.user.findUnique({
            where: {
                googleId: token.googleId
            }
        })

        let existingWatch = await prisma.watchedListings.findFirst({
            where: {
                userId: user.id,
                listingId: listingId
            }
        })

        if (existingWatch) {
            return;
        }

        await prisma.watchedListings.create({
            data: {
                userId: user.id,
                listingId: listingId
            },
        });

        await prisma.listing.update({
            where: {
                id: listingId
            },
            data: {
                watchCount: { increment: 1 }
            }
        });
    },
    delete: async (token: TokenDetails, listingId: number) => {
        let user = await prisma.user.findUnique({
            where: {
                googleId: token.googleId
            }
        })

        await prisma.watchedListings.deleteMany({
            where: {
                userId: user.id,
                listingId: listingId
            },
        });

        await prisma.listing.update({
            where: {
                id: listingId
            },
            data: {
                watchCount: { decrement: 1 }
            }
        });

    },
};