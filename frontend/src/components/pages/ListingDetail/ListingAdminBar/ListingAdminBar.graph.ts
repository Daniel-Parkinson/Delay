import { gql, TypedDocumentNode } from "@apollo/client";
import { DeleteListingMutation, DeleteListingMutationVariables, EditListingMutation, EditListingMutationVariables } from "./ListingAdminBar.graph.generated";

const EDIT_LISTING: TypedDocumentNode<EditListingMutation, EditListingMutationVariables> = gql`
    mutation EditListing($listingId: Int!, $listing: ListingInput!) {
        editListing(listingId: $listingId, listing: $listing) {
            id
        }
    }
`;

const DELETE_LISTING: TypedDocumentNode<DeleteListingMutation, DeleteListingMutationVariables> = gql`
    mutation DeleteListing($deleteListingId: Int!) {
        deleteListing(id: $deleteListingId)
    }
`;

export { EDIT_LISTING, DELETE_LISTING };