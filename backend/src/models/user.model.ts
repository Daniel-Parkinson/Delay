import { prisma } from "../database.ts";
import { GraphQLError } from 'graphql';
import type { TokenDetails } from "../interfaces/token-details.interface.ts";
import { addressCreationSchema, type Address } from "../interfaces/address.interface.ts";

export const UserModel = {
    me: async (token: TokenDetails) => {
        if(token == null || Object.keys(token).length === 0) {
            return new GraphQLError('You are not authorized to perform this action.', {
                extensions: {
                    code: 'FORBIDDEN',
                },
            });
        }

        const user = await prisma.user.findUnique({
            where: {
              googleId: token?.googleId
            },
            include: {
                watchedListings: { include: { listing: { include: { status: true } } }},
                basketListings: { include: { listing: { include: { status: true } } }},
                orders: { include: {orderLines: { include: { listing: true, status: true}}}},
                address: true,
                listings: { include: { images: true, status: true }},
                viewedListings: true
            },
        });
        return user;
    },
    all: async () => {
        return await prisma.user.findMany();
    },
    id: async (id: number) => {
        return await prisma.user.findUnique({
            where: {
                id: id
            },
            include: {
                listings: { include: { images: true, status: true }}
            },
        });
    },
    create: async (token: TokenDetails) => {
        let user = await prisma.user.findUnique({
            where: {
                googleId: token?.googleId
            },
        });

        if (user !== null){
            return user;
        }

        await prisma.user.create({
            data: {
                googleId: token?.googleId,
                email: token.email,
                forename: token.forename,
                surname: token.surname ?? ""
            },
        });

        return await prisma.user.findUnique({
            where: {
                googleId: token?.googleId
            },
        });

    },
    update: async (token: TokenDetails, address: Address) => {   
        const { error, value } = addressCreationSchema.validate(address);

        console.log(error);

        if (error) {
            return new GraphQLError('Address invalid.', {
                extensions: {
                    code: 'BADREQUEST',
                },
            });
        }
        
        let user = await prisma.user.findUnique({
            where: {
                googleId: token?.googleId
            },
            include: {
                address: true
            }
        })

        if (user.addressId === null){
            let newAddress = await prisma.address.create({
                data: address
            })

            await prisma.user.update({
                where: {
                    googleId: token?.googleId
                },
                data: {
                    addressId: newAddress.id
                }
            })
        } 
        else {
            await prisma.address.update({
                where:{
                    id: user.addressId
                },
                data: address
            })
        }
    },
    recentlyViewed: async (token: TokenDetails) => {
        let user = await prisma.user.findUnique({
            where: {
                googleId: token?.googleId
            },
            include: {
                address: true
            }
        });

        let viewedListings = await prisma.viewedListings.findMany({
            where: {
                userId: user.id,
                listing: { statusId: 1 } 
            },
            include: {
                listing: { include: { images: true, status: true }},
            },
            orderBy: {
                viewedDate: 'desc'
            },
            take: 10,
            distinct: ['listingId'],
        })

        return viewedListings.map(x => x.listing)
    }
}