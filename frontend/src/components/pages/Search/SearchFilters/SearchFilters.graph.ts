import { gql, TypedDocumentNode } from "@apollo/client";
import { FilterCategoriesQuery, FilterCategoriesQueryVariables } from "./SearchFilters.graph.generated";

const GET_CATEGORIES: TypedDocumentNode<FilterCategoriesQuery, FilterCategoriesQueryVariables> = gql`
    query FilterCategories {
        categories {
            id
            name
        }
    }
`;

export { GET_CATEGORIES };