import * as Types from '../../../../types/__generated__/graphql';

export type OrderQueryVariables = Types.Exact<{
  orderId?: Types.InputMaybe<Types.Scalars['Int']['input']>;
}>;


export type OrderQuery = { order: { __typename: 'Order', createdDate: unknown | null, id: string, reference: string | null, orderLines: Array<{ __typename: 'OrderLine', id: string, deliveryOption: string | null, status: { __typename: 'OrderLineStatus', id: string, name: string | null } | null, listing: { __typename: 'Listing', id: string, title: string | null, price: number | null, postageCost: number | null } | null } | null> | null } | null };
