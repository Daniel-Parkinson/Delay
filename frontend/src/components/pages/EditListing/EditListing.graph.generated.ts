import * as Types from '../../../types/__generated__/graphql';

export type CategoriesForEditListingQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type CategoriesForEditListingQuery = { categories: Array<{ __typename: 'Category', id: string, name: string | null } | null> | null };

export type ListingByIdForEditListingQueryVariables = Types.Exact<{
  id: Types.Scalars['Int']['input'];
}>;


export type ListingByIdForEditListingQuery = { listing: { __typename: 'Listing', id: string, title: string | null, createdDate: unknown | null, price: number | null, postageCost: number | null, hasDelivery: boolean | null, hasCollection: boolean | null, viewCount: number | null, watchCount: number | null, description: string | null, category: { __typename: 'Category', id: string } | null, images: Array<{ __typename: 'ListingImage', id: string, main: boolean | null, sortOrder: number | null } | null> | null, author: { __typename: 'User', id: string } | null, status: { __typename: 'ListingStatus', id: string, name: string | null } | null } | null };

export type EditListingMutationVariables = Types.Exact<{
  listingId: Types.Scalars['Int']['input'];
  listing: Types.ListingInput;
}>;


export type EditListingMutation = { editListing: { __typename: 'Listing', id: string } | null };

export type UpdateImageForEditListingMutationVariables = Types.Exact<{
  listingId: Types.Scalars['Int']['input'];
  imageId: Types.Scalars['Int']['input'];
  sortOrder: Types.Scalars['Int']['input'];
  main: Types.Scalars['Boolean']['input'];
}>;


export type UpdateImageForEditListingMutation = { updateImage: boolean | null };

export type RemoveImagesForEditListingMutationVariables = Types.Exact<{
  listingId: Types.Scalars['Int']['input'];
  remainingImages?: Types.InputMaybe<Array<Types.InputMaybe<Types.Scalars['Int']['input']>> | Types.InputMaybe<Types.Scalars['Int']['input']>>;
}>;


export type RemoveImagesForEditListingMutation = { removeImages: boolean | null };
