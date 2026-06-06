import { DateTimeTypeDefinition } from 'graphql-scalars'

const typeDefs = `
    type User {
        id: ID!
        googleId: String
        forename: String
        surname: String
        email: String
        address: Address
        listings: [Listing]
        watchedListings: [WatchedListing]
        recentlyViewed: [Listing]
        basketListings: [Listing]
        orders: [Order]
    }

    type Address {
        id: ID!
        number: Int
        name: String
        street: String
        town: String
        locality: String
        postcode: String
        country: String
    }

    type Listing {
        id: ID!
        title: String
        description: String
        price: Float
        hasCollection: Boolean
        hasDelivery: Boolean
        postageCost: Float
        status: ListingStatus
        author: User
        createdDate: DateTime
        category: Category
        images: [ListingImage]
        watchCount: Int
        viewCount: Int
    }   

    type ListingStatus {
        id: ID!
        name: String
        description: String
    }

    type ListingImage {
        id: ID!
        main: Boolean
        sortOrder: Int
    }

    type WatchedListing {
        listing: Listing!
        watchedDate: DateTime
    }

    type Category {
        id: ID!
        name: String
    }

    type SearchResult {
        listings: [Listing]
        resultCount: Int
    }

    type Order {
        id: ID!
        reference: String
        createdDate: DateTime
        orderLines: [OrderLine]
    }

    type OrderLine {
        id: ID!
        listing: Listing
        status: OrderLineStatus
        deliveryOption: String
    }

    type OrderLineStatus {
        id: ID!
        name: String
    }

    input UserInput {
        googleId: String
        name: String
        email: String
    }
    
    input AddressInput {
        number: Int
        name: String
        street: String
        town: String
        locality: String
        postcode: String
        country: String
    }

    input ListingInput {
        title: String
        description: String
        price: Float
        hasCollection: Boolean
        hasDelivery: Boolean
        postageCost: Float
        statusId: Int
        categoryId: Int
    }

    input OrderInput {
        number: Int
        name: String
        street: String
        town: String
        locality: String
        postcode: String
        country: String
    }

    type Query {
        users: [User]
        user(id: Int): User
        me: User
        listings: [Listing]
        listing(id: Int): Listing
        search(term: String, categoryId: Int): [Listing]
        indexSearch(term: String, categoryIds: [Int], hasDelivery: Boolean, hasCollection: Boolean, pageSize: Int, pageNumber: Int, sortType: String): SearchResult
        mostViewed: [Listing]
        categories: [Category]
        category(categoryId: Int): Category
        order(orderId: Int): Order
    }

    type Mutation {
        createUser: User
        editUser(address: AddressInput!): Boolean
        createListing(listing: ListingInput!): Listing
        editListing(listingId: Int!, listing: ListingInput!): Listing
        deleteListing(id: Int!): Boolean
        addWatch(listingId: Int!): Boolean
        removeWatch(listingId: Int!): Boolean
        addView(listingId: Int!): Boolean
        setMainImage(listingId: Int!, imageId: Int!): Boolean
        updateImage(listingId: Int!, imageId: Int!, sortOrder: Int!, main: Boolean!): Boolean
        removeImages(remainingImages: [Int], listingId: Int!): Boolean
        addBasketItem(listingId: Int!): Boolean
        removeBasketItem(listingId: Int!): Boolean
        createOrder: Int
        createOrderLine(listingId: Int!, orderId: Int!, deliveryOption: String): Int
    }

    scalar DateTime
    `;

export {
    DateTimeTypeDefinition,
    typeDefs
}
