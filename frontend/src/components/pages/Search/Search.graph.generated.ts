import * as Types from '../../../types/__generated__/graphql';

export type IndexSearchQueryVariables = Types.Exact<{
  pageNumber?: Types.InputMaybe<Types.Scalars['Int']['input']>;
  pageSize?: Types.InputMaybe<Types.Scalars['Int']['input']>;
  sortType?: Types.InputMaybe<Types.Scalars['String']['input']>;
  hasCollection?: Types.InputMaybe<Types.Scalars['Boolean']['input']>;
  hasDelivery?: Types.InputMaybe<Types.Scalars['Boolean']['input']>;
  categoryIds?: Types.InputMaybe<Array<Types.InputMaybe<Types.Scalars['Int']['input']>> | Types.InputMaybe<Types.Scalars['Int']['input']>>;
  term?: Types.InputMaybe<Types.Scalars['String']['input']>;
}>;


export type IndexSearchQuery = { indexSearch: { __typename: 'SearchResult', resultCount: number | null, listings: Array<{ __typename: 'Listing', id: string, title: string | null, price: number | null, postageCost: number | null, viewCount: number | null, watchCount: number | null, hasDelivery: boolean | null, hasCollection: boolean | null } | null> | null } | null };
