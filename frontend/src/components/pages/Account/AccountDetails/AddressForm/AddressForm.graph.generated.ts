import * as Types from '../../../../../types/__generated__/graphql';

export type AddressMeQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type AddressMeQuery = { me: { __typename: 'User', forename: string | null, surname: string | null, email: string | null, address: { __typename: 'Address', number: number | null, name: string | null, street: string | null, town: string | null, locality: string | null, postcode: string | null, country: string | null } | null } | null };

export type EditUserMutationVariables = Types.Exact<{
  address: Types.AddressInput;
}>;


export type EditUserMutation = { editUser: boolean | null };
