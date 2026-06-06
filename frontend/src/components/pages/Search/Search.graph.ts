import { gql, TypedDocumentNode } from "@apollo/client";
import { IndexSearchQuery, IndexSearchQueryVariables } from "./Search.graph.generated";

const SEARCH_LISTINGS: TypedDocumentNode<IndexSearchQuery, IndexSearchQueryVariables> = gql`
    query IndexSearch($pageNumber: Int, $pageSize: Int, $sortType: String, $hasCollection: Boolean, $hasDelivery: Boolean, $categoryIds: [Int], $term: String) {
        indexSearch(pageNumber: $pageNumber, pageSize: $pageSize, sortType: $sortType, hasCollection: $hasCollection, hasDelivery: $hasDelivery, categoryIds: $categoryIds, term: $term) {
            listings {
                id
                title
                price
                postageCost
                viewCount
                watchCount
                hasDelivery
                hasCollection
            }
            resultCount
        }
    }
`

export { SEARCH_LISTINGS };