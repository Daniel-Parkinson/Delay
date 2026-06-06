import * as Types from '../../../../types/__generated__/graphql';

export type CreateUserMutationVariables = Types.Exact<{ [key: string]: never; }>;


export type CreateUserMutation = { createUser: { __typename: 'User', forename: string | null } | null };

export type MeQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type MeQuery = { me: { __typename: 'User', forename: string | null } | null };
