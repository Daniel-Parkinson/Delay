import * as Types from '../../../types/__generated__/graphql';

export type HomeMeQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type HomeMeQuery = { me: { __typename: 'User', watchedListings: Array<{ __typename: 'WatchedListing', listing: { __typename: 'Listing', id: string, title: string | null, price: number | null, images: Array<{ __typename: 'ListingImage', id: string, main: boolean | null } | null> | null, status: { __typename: 'ListingStatus', id: string } | null } } | null> | null, recentlyViewed: Array<{ __typename: 'Listing', id: string, title: string | null, price: number | null, images: Array<{ __typename: 'ListingImage', id: string, main: boolean | null } | null> | null } | null> | null, listings: Array<{ __typename: 'Listing', id: string, title: string | null, createdDate: unknown | null, price: number | null, postageCost: number | null, hasDelivery: boolean | null, hasCollection: boolean | null, viewCount: number | null, watchCount: number | null, images: Array<{ __typename: 'ListingImage', id: string, main: boolean | null } | null> | null, status: { __typename: 'ListingStatus', id: string } | null } | null> | null } | null };

export type MostViewedQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type MostViewedQuery = { mostViewed: Array<{ __typename: 'Listing', id: string, title: string | null, price: number | null, images: Array<{ __typename: 'ListingImage', id: string, main: boolean | null } | null> | null } | null> | null };
