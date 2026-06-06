import * as Types from '../../../../types/__generated__/graphql';

export type OrdersQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type OrdersQuery = { me: { __typename: 'User', orders: Array<{ __typename: 'Order', id: string, createdDate: unknown | null, reference: string | null, orderLines: Array<{ __typename: 'OrderLine', id: string, deliveryOption: string | null, listing: { __typename: 'Listing', id: string, title: string | null, price: number | null, postageCost: number | null } | null } | null> | null } | null> | null } | null };
