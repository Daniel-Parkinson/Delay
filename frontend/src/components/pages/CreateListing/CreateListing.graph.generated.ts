import * as Types from '../../../types/__generated__/graphql';

export type CategoriesQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type CategoriesQuery = { categories: Array<{ __typename: 'Category', id: string, name: string | null } | null> | null };

export type CreateListingMutationVariables = Types.Exact<{
  listing: Types.ListingInput;
}>;


export type CreateListingMutation = { createListing: { __typename: 'Listing', id: string } | null };

export type UpdateImageMutationVariables = Types.Exact<{
  listingId: Types.Scalars['Int']['input'];
  imageId: Types.Scalars['Int']['input'];
  sortOrder: Types.Scalars['Int']['input'];
  main: Types.Scalars['Boolean']['input'];
}>;


export type UpdateImageMutation = { updateImage: boolean | null };

export type RemoveImagesMutationVariables = Types.Exact<{
  listingId: Types.Scalars['Int']['input'];
  remainingImages?: Types.InputMaybe<Array<Types.InputMaybe<Types.Scalars['Int']['input']>> | Types.InputMaybe<Types.Scalars['Int']['input']>>;
}>;


export type RemoveImagesMutation = { removeImages: boolean | null };
