import { prisma } from "../database.ts";
import type { TokenDetails } from "../interfaces/token-details.interface.ts";

export const ImageModel = {
    setMain: async (token: TokenDetails, listingId: number, imageId: number) => {
        let user = await prisma.user.findUnique({
            where: {
                googleId: token.googleId
            }
        })

        let listing = await prisma.listing.findUnique({
            where: {
                id: listingId,
                authorId: user.id
            }
        })

        if(listing == null)
            return null;

        await prisma.listingImage.updateMany({
            where: {
                listingId: listingId
            },
            data: {
                main: false
            }
        })

        await prisma.listingImage.updateMany({
            where: {
                listingId: listingId,
                id: imageId
            },
            data: {
                main: true
            }
        })
    },
    update: async (token: TokenDetails, listingId: number, imageId: number, sortOrder: number, main: boolean) => {
        let user = await prisma.user.findUnique({
            where: {
                googleId: token.googleId
            }
        })

        let listing = await prisma.listing.findUnique({
            where: {
                id: listingId,
                authorId: user.id
            }
        })

        if(listing == null)
            return null;

        // await prisma.listingImage.updateMany({
        //     where: {
        //         listingId: listingId
        //     },
        //     data: {
        //         main: false
        //     }
        // })

        await prisma.listingImage.update({
            where: {
                listingId: listingId,
                id: imageId
            },
            data: {
                main: main,
                sortOrder: sortOrder
            }
        })
    },
    deleteUnused: async (token: TokenDetails, listingId: number, imageIds: number[]) => {
        let user = await prisma.user.findUnique({
            where: {
                googleId: token.googleId
            }
        })

        let listing = await prisma.listing.findUnique({
            where: {
                id: listingId,
                authorId: user.id
            }
        })

        if(listing == null)
            return null;

        await prisma.listingImage.deleteMany({
            where: {
                listingId: listingId,
                id: {
                    notIn: imageIds
                }
            }
        })
    },
};