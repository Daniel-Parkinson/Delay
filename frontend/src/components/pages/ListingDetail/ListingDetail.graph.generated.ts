import * as Types from '../../../types/__generated__/graphql';

export type ListingByIdQueryVariables = Types.Exact<{
  id: Types.Scalars['Int']['input'];
}>;


export type ListingByIdQuery = { listing: { __typename: 'Listing', id: string, title: string | null, createdDate: unknown | null, price: number | null, postageCost: number | null, hasDelivery: boolean | null, hasCollection: boolean | null, viewCount: number | null, watchCount: number | null, description: string | null, images: Array<{ __typename: 'ListingImage', id: string, main: boolean | null, sortOrder: number | null } | null> | null, author: { __typename: 'User', id: string } | null, status: { __typename: 'ListingStatus', id: string, name: string | null } | null } | null };

export type ListingMeQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type ListingMeQuery = { me: { __typename: 'User', id: string, watchedListings: Array<{ __typename: 'WatchedListing', listing: { __typename: 'Listing', id: string } } | null> | null, basketListings: Array<{ __typename: 'Listing', id: string } | null> | null } | null };

export type AddViewMutationVariables = Types.Exact<{
  listingId: Types.Scalars['Int']['input'];
}>;


export type AddViewMutation = { addView: boolean | null };

export type WatchListingMutationVariables = Types.Exact<{
  listingId: Types.Scalars['Int']['input'];
}>;


export type WatchListingMutation = { addWatch: boolean | null };

export type RemoveWatchMutationVariables = Types.Exact<{
  listingId: Types.Scalars['Int']['input'];
}>;


export type RemoveWatchMutation = { removeWatch: boolean | null };

export type AddBasketItemMutationVariables = Types.Exact<{
  listingId: Types.Scalars['Int']['input'];
}>;


export type AddBasketItemMutation = { addBasketItem: boolean | null };
