import * as Types from '../../../types/__generated__/graphql';

export type BasketListingsQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type BasketListingsQuery = { me: { __typename: 'User', basketListings: Array<{ __typename: 'Listing', id: string, title: string | null, price: number | null, postageCost: number | null, hasCollection: boolean | null, hasDelivery: boolean | null } | null> | null } | null };

export type CreateOrderMutationVariables = Types.Exact<{ [key: string]: never; }>;


export type CreateOrderMutation = { createOrder: number | null };

export type CreateOrderLineMutationVariables = Types.Exact<{
  listingId: Types.Scalars['Int']['input'];
  orderId: Types.Scalars['Int']['input'];
  deliveryOption: Types.Scalars['String']['input'];
}>;


export type CreateOrderLineMutation = { createOrderLine: number | null };
