import { prisma } from "../database.ts";
import type { TokenDetails } from "../interfaces/token-details.interface.ts";

export const OrderModel = {
    createOrder: async (token: TokenDetails) => {
        let user = await prisma.user.findUnique({
            where: {
                googleId: token.googleId
            }
        })

        const date = new Date();
        date.setHours(0, 0, 0, 0);

        const existingOrders = await prisma.order.findMany({
            where: {
                userId: user.id,
                createdDate: { gt: date }
            }
        });

        const orderNumber = existingOrders.length + 1;

        const newOrder = await prisma.order.create({
            data: {
                userId: user.id,
                reference: `#${date.getFullYear()}${date.getMonth()}${date.getDate()}-${user.id}-${orderNumber}`
            }
        })

        return newOrder.id;
    },
    createOrderLine: async (token: TokenDetails, listingId: number, orderId: number, deliveryOption: string) => {
        let user = await prisma.user.findUnique({
            where: {
                googleId: token.googleId
            }
        })

        await prisma.basketListings.deleteMany({
            where: {
                listingId: listingId
            }
        });

        await prisma.listing.update({
            where: {
                id: listingId
            },
            data: {
                statusId: 2
            }
        })

        await prisma.orderLine.create({
            data: {
                orderId: orderId,
                listingId: listingId,
                deliveryOption: deliveryOption,
                statusId: 0
            }
        })
    },
    get: async (token: TokenDetails, orderId: number) => {
        let user = await prisma.user.findUnique({
            where: {
                googleId: token.googleId
            }
        })

        return await prisma.order.findFirst({
            where: {
                userId: user.id,
                id: orderId
            },
            include: {
                orderLines: {include: {listing: true, status: true}}
            }
        })
    },
};