import { TypedDocumentNode, gql } from "@apollo/client";
import { ListingByIdQuery, ListingByIdQueryVariables, ListingMeQuery, ListingMeQueryVariables, AddViewMutation, AddViewMutationVariables, WatchListingMutation, WatchListingMutationVariables, RemoveWatchMutation, RemoveWatchMutationVariables, AddBasketItemMutation, AddBasketItemMutationVariables } from "./ListingDetail.graph.generated";

const GET_LISTING: TypedDocumentNode<ListingByIdQuery, ListingByIdQueryVariables> = gql`
    query ListingById($id: Int!) {
        listing(id: $id) {
            id
            title
            createdDate
            price
            postageCost
            hasDelivery
            hasCollection
            viewCount
            watchCount
            description
            images {
                id
                main
                sortOrder
            }
            author {
                id
            }
            status {
                id
                name
            }
        }
    }
`;

const GET_ME: TypedDocumentNode<ListingMeQuery, ListingMeQueryVariables> = gql`
    query ListingMe {
        me {
            id
            watchedListings {
                listing {
                    id
                }
            }
            basketListings {
                id
            }
        }
    }
`;

const ADD_VIEW: TypedDocumentNode<AddViewMutation, AddViewMutationVariables> = gql`
    mutation AddView($listingId: Int!) {
        addView(listingId: $listingId)
    }
`;

const WATCH_LISTING: TypedDocumentNode<WatchListingMutation, WatchListingMutationVariables> = gql`
    mutation WatchListing($listingId: Int!) {
        addWatch(listingId: $listingId)
    }
`;

const REMOVE_WATCH: TypedDocumentNode<RemoveWatchMutation, RemoveWatchMutationVariables> = gql`
    mutation RemoveWatch($listingId: Int!) {
        removeWatch(listingId: $listingId)
    }
`

const ADD_TO_BASKET: TypedDocumentNode<AddBasketItemMutation, AddBasketItemMutationVariables> = gql`
    mutation AddBasketItem($listingId: Int!) {
        addBasketItem(listingId: $listingId)
    }
`

export { GET_LISTING, GET_ME, ADD_VIEW, WATCH_LISTING, REMOVE_WATCH, ADD_TO_BASKET };