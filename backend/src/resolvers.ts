import { UserModel } from "./models/user.model.ts";
import type { Context } from "./interfaces/context.interface.ts";
import { ListingModel } from "./models/listing.model.ts";
import { WatchingModel } from "./models/watching.model.ts";
import { ViewsModel } from "./models/views.model.ts";
import { ImageModel } from "./models/image.model.ts";
import { DateTimeResolver } from 'graphql-scalars';
import { CategoryModel } from "./models/category.model.ts";
import { BasketModel } from "./models/basket.model.ts";
import { OrderModel } from "./models/order.model.ts";

const Query = {
    users: (parent, args, contextValue: Context, info) => {
        return UserModel.all();
    },
    user: (parent, args, contextValue: Context, info) => {
        return UserModel.id(args.id);
    },
    me: (parent, args, contextValue: Context, info) => {
        return UserModel.me(contextValue.tokenDetails);
    },
    listings: (parent, args, contextValue: Context, info) => {
        return ListingModel.all();
    },
    listing: (parent, args, contextValue: Context, info) => {
        return ListingModel.id(args.id,  contextValue.tokenDetails);
    },
    search: (parent, args, contextValue: Context, info) => {
        return ListingModel.search(args.term, args.categoryId);
    },
    indexSearch: (parent, args, contextValue: Context, info) => {
        return ListingModel.indexSearch(args.term, args.categoryIds, args.hasDelivery, args.hasCollection, args.pageSize, args.pageNumber, args.sortType);
    },
    mostViewed: (parent, args, contextValue: Context, info) => {
        return ListingModel.mostViewed();
    },
    categories: (parent, args, contextValue: Context, info) => {
        return CategoryModel.all();
    },
    category: (parent, args, contextValue: Context, info) => {
        return CategoryModel.id(args.categoryId);
    },
    order: (parent, args, contextValue: Context, info) => {
        return OrderModel.get(contextValue.tokenDetails, args.orderId);
    }
}


const User = {
    googleId: (parent, args, contextValue: Context, info) => {
        if(contextValue.tokenDetails?.googleId === parent.googleId)
            return parent.googleId;
        else
            return null;
    },
    email: (parent, args, contextValue: Context, info) => {
        if(contextValue.tokenDetails?.googleId === parent.googleId)
            return parent.email;
        else
            return null;
    },
    address: (parent, args, contextValue: Context, info) => {
        if(contextValue.tokenDetails?.googleId === parent.googleId)
            return parent.address;
        else
            return null;
    },
    watchedListings: (parent, args, contextValue: Context, info) => {
        if(contextValue.tokenDetails?.googleId === parent.googleId)
            return parent.watchedListings.filter(x => x.listing.statusId === 1);
        else
            return null;
    },
    listings: (parent, args, contextValue: Context, info) => {
        if(contextValue.tokenDetails?.googleId === parent.googleId)
            return parent.listings;
        else
            return parent.listings.filter((listing) => listing.statusId == 1);
    },
    recentlyViewed: (parent, args, contextValue: Context, info) => {
        if(contextValue.tokenDetails?.googleId === parent.googleId)
            return UserModel.recentlyViewed(contextValue.tokenDetails);
        else
            return null;
    },
    basketListings: (parent, args, contextValue: Context, info) => {
        if(contextValue.tokenDetails?.googleId === parent.googleId)
            return parent.basketListings.map(x => x.listing);
        else
            return null;
    }
}

const Mutation = {
    createUser: async (_obj, args, context: Context, _info) => {
        return UserModel.create(context.tokenDetails);
    },
    editUser: async (_obj, args, context: Context, _info) => {
        return UserModel.update(context.tokenDetails, args.address);
    },
    createListing: async (_obj, args, context: Context, _info) => {
        return ListingModel.create(context.tokenDetails, args.listing);
    },
    editListing: async (_obj, args, context: Context, _info) => {
        return ListingModel.edit(context.tokenDetails, args.listing, args.listingId);
    },
    deleteListing: async (_obj, args, context: Context, _info) => {
        ListingModel.delete(context.tokenDetails, args.id);
    },
    addWatch: async (_obj, args, context: Context, _info) => {
        WatchingModel.create(context.tokenDetails, args.listingId);
    },
    removeWatch: async (_obj, args, context: Context, _info) => {
        WatchingModel.delete(context.tokenDetails, args.listingId);
    },
    addView: async (_obj, args, context: Context, _info) => {
        ViewsModel.create(context.tokenDetails, args.listingId);
    },
    setMainImage: async (_obj, args, context: Context, _info) => {
        ImageModel.setMain(context.tokenDetails, args.listingId, args.imageId);
    },
    updateImage: async (_obj, args, context: Context, _info) => {
        ImageModel.update(context.tokenDetails, args.listingId, args.imageId, args.sortOrder, args.main);
    },
    removeImages: async (_obj, args, context: Context, _info) => {
        ImageModel.deleteUnused(context.tokenDetails, args.listingId, args.remainingImages);
    },
    addBasketItem: async (_obj, args, context: Context, _info) => {
        BasketModel.add(context.tokenDetails, args.listingId);
    },
    removeBasketItem: async (_obj, args, context: Context, _info) => {
        BasketModel.remove(context.tokenDetails, args.listingId);
    },
    createOrder: async (_obj, args, context: Context, _info) => {
        return OrderModel.createOrder(context.tokenDetails);
    },
    createOrderLine: async (_obj, args, context: Context, _info) => {
        OrderModel.createOrderLine(context.tokenDetails, args.listingId, args.orderId, args.deliveryOption);
    }
}

const resolvers = { Query, User, Mutation, DateTime: DateTimeResolver};

export { resolvers };