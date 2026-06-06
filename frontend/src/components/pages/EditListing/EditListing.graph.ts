import { TypedDocumentNode, gql } from "@apollo/client";
import { CategoriesForEditListingQuery, CategoriesForEditListingQueryVariables, ListingByIdForEditListingQuery, ListingByIdForEditListingQueryVariables, EditListingMutation, EditListingMutationVariables, UpdateImageForEditListingMutation, UpdateImageForEditListingMutationVariables, RemoveImagesForEditListingMutation, RemoveImagesForEditListingMutationVariables } from "./EditListing.graph.generated";

const GET_CATEGORIES: TypedDocumentNode<CategoriesForEditListingQuery, CategoriesForEditListingQueryVariables> = gql`
    query CategoriesForEditListing {
        categories {
            id
            name
        }
    }
`;

const GET_LISTING: TypedDocumentNode<ListingByIdForEditListingQuery, ListingByIdForEditListingQueryVariables> = gql`
    query ListingByIdForEditListing($id: Int!) {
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
            category {
                id
            }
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

const EDIT_LISTING: TypedDocumentNode<EditListingMutation, EditListingMutationVariables> = gql`
    mutation EditListing($listingId: Int!, $listing: ListingInput!) {
        editListing(listingId: $listingId, listing: $listing) {
            id
        }
    }
`;

const UPDATE_IMAGE: TypedDocumentNode<UpdateImageForEditListingMutation, UpdateImageForEditListingMutationVariables> = gql`
    mutation UpdateImageForEditListing($listingId: Int!, $imageId: Int!, $sortOrder: Int!, $main: Boolean!) {
        updateImage(listingId: $listingId, imageId: $imageId, sortOrder: $sortOrder, main: $main)
    }
`

const REMOVE_IMAGES: TypedDocumentNode<RemoveImagesForEditListingMutation, RemoveImagesForEditListingMutationVariables> = gql`
    mutation RemoveImagesForEditListing($listingId: Int!, $remainingImages: [Int]) {
        removeImages(listingId: $listingId, remainingImages: $remainingImages)
    }
`

export { GET_CATEGORIES, GET_LISTING, EDIT_LISTING, UPDATE_IMAGE, REMOVE_IMAGES };