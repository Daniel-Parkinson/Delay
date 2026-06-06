import * as Types from '../../../../types/__generated__/graphql';

export type AccountSellingQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type AccountSellingQuery = { me: { __typename: 'User', listings: Array<{ __typename: 'Listing', id: string, title: string | null, createdDate: unknown | null, price: number | null, postageCost: number | null, hasDelivery: boolean | null, hasCollection: boolean | null, viewCount: number | null, watchCount: number | null, images: Array<{ __typename: 'ListingImage', id: string, main: boolean | null } | null> | null, status: { __typename: 'ListingStatus', id: string } | null } | null> | null } | null };
