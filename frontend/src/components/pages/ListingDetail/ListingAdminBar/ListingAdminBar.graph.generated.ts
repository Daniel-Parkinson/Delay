import * as Types from '../../../../types/__generated__/graphql';

export type EditListingMutationVariables = Types.Exact<{
  listingId: Types.Scalars['Int']['input'];
  listing: Types.ListingInput;
}>;


export type EditListingMutation = { editListing: { __typename: 'Listing', id: string } | null };

export type DeleteListingMutationVariables = Types.Exact<{
  deleteListingId: Types.Scalars['Int']['input'];
}>;


export type DeleteListingMutation = { deleteListing: boolean | null };
