import { gql, TypedDocumentNode } from "@apollo/client";
import { AccountWatchedQuery, AccountWatchedQueryVariables } from "./AccountWatched.graph.generated";

const GET_WATCHED: TypedDocumentNode<AccountWatchedQuery, AccountWatchedQueryVariables> = gql`
    query AccountWatched {
        me {
            watchedListings {
                listing {
                    id,
                    title,
                    createdDate,
                    price,
                    postageCost,
                    hasDelivery,
                    hasCollection,
                    viewCount,
                    watchCount,
                }
            }
        }
    }
`;

export { GET_WATCHED };