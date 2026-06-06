import * as Types from '../../../../types/__generated__/graphql';

export type FilterCategoriesQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type FilterCategoriesQuery = { categories: Array<{ __typename: 'Category', id: string, name: string | null } | null> | null };
