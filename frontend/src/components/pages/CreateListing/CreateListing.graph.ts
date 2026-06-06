import { TypedDocumentNode, gql } from "@apollo/client";
import { CategoriesQuery, CategoriesQueryVariables, CreateListingMutation, CreateListingMutationVariables, UpdateImageMutation, UpdateImageMutationVariables, RemoveImagesMutation, RemoveImagesMutationVariables } from "./CreateListing.graph.generated";

const GET_CATEGORIES: TypedDocumentNode<CategoriesQuery, CategoriesQueryVariables> = gql`
    query Categories {
        categories {
            id
            name
        }
    }
`;

const CREATE_LISTING: TypedDocumentNode<CreateListingMutation, CreateListingMutationVariables> = gql`
    mutation CreateListing($listing: ListingInput!) {
        createListing(listing: $listing) {
            id
        }
    }
`;

const UPDATE_IMAGE: TypedDocumentNode<UpdateImageMutation, UpdateImageMutationVariables> = gql`
    mutation UpdateImage($listingId: Int!, $imageId: Int!, $sortOrder: Int!, $main: Boolean!) {
        updateImage(listingId: $listingId, imageId: $imageId, sortOrder: $sortOrder, main: $main)
    }
`

const REMOVE_IMAGES: TypedDocumentNode<RemoveImagesMutation, RemoveImagesMutationVariables> = gql`
    mutation RemoveImages($listingId: Int!, $remainingImages: [Int]) {
        removeImages(listingId: $listingId, remainingImages: $remainingImages)
    }
`

export { GET_CATEGORIES, CREATE_LISTING, UPDATE_IMAGE, REMOVE_IMAGES };