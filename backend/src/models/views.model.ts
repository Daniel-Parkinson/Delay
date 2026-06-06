import { prisma } from "../database.ts";
import type { TokenDetails } from "../interfaces/token-details.interface.ts";

export const ViewsModel = {
    create: async (token: TokenDetails, listingId: number) => {
        let user = await prisma.user.findUnique({
            where: {
                googleId: token.googleId
            }
        })

        await prisma.viewedListings.create({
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
                viewCount: { increment: 1 }
            }
        });
    },
};