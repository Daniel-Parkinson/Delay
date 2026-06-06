import { listingCreationSchema, listingEditSchema, type Listing } from "../interfaces/listing.interface.ts";
import { prisma } from "../database.ts";
import type { TokenDetails } from "../interfaces/token-details.interface.ts";
import { GraphQLError } from "graphql";
import SearchIndex from "./../search/meilisearch.ts";

export const ListingModel = {
    all: async () => {
        return prisma.listing.findMany({
            where: {
                statusId: 1
            },
            include: {
                author: { include: { address: true }},
                images: true,
                category: true,
                status: true
            },
        })
    },
    id: async (id: number, token: TokenDetails) => {
        let listing = await prisma.listing.findUnique({
            where: {
                id: id
            },
            include: {
                author: { include: { address: true }},
                images: true,
                category: true,
                status: true
            },
        });

        if(token?.googleId !== listing.author.googleId && listing.statusId !== 1)
            return false;
        else
            return listing;
    },
    mostViewed: async () => {
        return prisma.listing.findMany({
            where: {
                statusId: 1
            },
            include: {
                author: true,
                images: true,
                category: true,
            },
            orderBy: {
                viewCount: 'desc',
            },
            take: 10
        })
    },
    search: async (term: string, categoryId: number) => {
        if(term && categoryId) {
            return await prisma.listing.findMany({
                where: {
                    AND: [
                        { statusId: 1 },
                        { categoryId: categoryId },
                        {
                            OR: [
                                { title: 
                                    {
                                        contains: term,
                                        mode: 'insensitive'
                                    }
                                },
                                { description: 
                                    {
                                        contains: term,
                                        mode: 'insensitive'
                                    }
                                },
                            ]
                        }
                    ]
                },
                include: {
                    author: { include: { address: true }},
                    images: true,
                    category: true,
                    status: true
                },
            })
        }

        // If we only have a search term
        if(term) {
            return await prisma.listing.findMany({
                where: {
                    AND: [
                        { statusId: 1 },
                        {
                            OR: [
                                { title: 
                                    {
                                        contains: term,
                                        mode: 'insensitive'
                                    }
                                },
                                { description: 
                                    {
                                        contains: term,
                                        mode: 'insensitive'
                                    }
                                },
                            ]
                        }
                    ]
                },
                include: {
                    author: { include: { address: true }},
                    images: true,
                    category: true,
                    status: true
                },
            })
        }

        if(categoryId){
            return await prisma.listing.findMany({
                where: {
                    statusId: 1,
                    categoryId: categoryId
                },
                include: {
                    author: { include: { address: true }},
                    images: true,
                    category: true,
                    status: true
                },
            }) 
        }

    },
    indexSearch: async (term: string, categoryIds: number[], hasDelivery: boolean, hasCollection: boolean, pageSize: number, pageNumber: number, sortType: string) => {  
        const offset = pageSize * (pageNumber - 1);
        
        const result = await SearchIndex(term, categoryIds, hasDelivery, hasCollection, pageSize, offset, sortType);

        const listingIds = result.hits.map(h => h.id);

        console.log(listingIds);

        const listings = await prisma.listing.findMany({
            where: { id: { in: listingIds } }
        });

        const ordered = listingIds.map(id => listings.find(l => l.id === id));

        console.log(ordered);

        return {
            listings: ordered.filter(x => x !== null && x !== undefined),
            resultCount: result.estimatedTotalHits
        }
    },
    create: async (token: TokenDetails, listing: Listing) => {
        const { error, value } = listingCreationSchema.validate(listing)

        if (error) {
            throw new GraphQLError('Listing invalid.', {
                extensions: {
                    code: 'BADREQUEST',
                },
            });
        }
        
        let user = await prisma.user.findUnique({
            where: {
                googleId: token?.googleId
            }
        })

        return await prisma.listing.create({
            // @ts-ignore
            data: {
                ...listing,
                authorId: user.id,
            },
        });
    },
    edit: async (token: TokenDetails, listing: Listing, id: number) => {     
        const { error, value } = listingEditSchema.validate(listing)

        if (error) {
            return new GraphQLError('Listing invalid.', {
                extensions: {
                    code: 'BADREQUEST',
                },
            });
        }

        try {
            let user = await prisma.user.findUnique({
                where: {
                    googleId: token?.googleId
                }
            })

            await prisma.listing.update({
                where: {
                    id: id,
                    authorId: user.id
                },
                data: {
                    ...listing
                },
            });
        }
        catch (e) {
            console.log(e);
        }

        if (listing.statusId !== 1) {
            await prisma.basketListings.deleteMany({
                where: {
                    listingId: id
                }
            })
        }
    },
    delete: async (token: TokenDetails, id: number) => {
        let user = await prisma.user.findUnique({
            where: {
                googleId: token?.googleId
            }
        })

        const listing = await prisma.listing.findUnique({
            where: {
                id: id
            }
        })

        if (listing.statusId === 2 || listing.authorId !== user.id)
            return;

        await prisma.watchedListings.deleteMany({
            where: {
                listingId: id
            }
        })

        await prisma.viewedListings.deleteMany({
            where: {
                listingId: id
            }
        })

        await prisma.basketListings.deleteMany({
            where: {
                listingId: id
            }
        })

        await prisma.listingImage.deleteMany({
            where: {
                listingId: id
            }
        })

        await prisma.listing.delete({
            where: {
                id: id,
                authorId: user.id
            },
        });
    },
};