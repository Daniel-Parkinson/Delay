import * as Types from '../../../../types/__generated__/graphql';

export type AccountWatchedQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type AccountWatchedQuery = { me: { __typename: 'User', watchedListings: Array<{ __typename: 'WatchedListing', listing: { __typename: 'Listing', id: string, title: string | null, createdDate: unknown | null, price: number | null, postageCost: number | null, hasDelivery: boolean | null, hasCollection: boolean | null, viewCount: number | null, watchCount: number | null } } | null> | null } | null };
