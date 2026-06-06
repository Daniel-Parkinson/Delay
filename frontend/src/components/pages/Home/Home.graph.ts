import { TypedDocumentNode, gql } from "@apollo/client";
import { HomeMeQuery, HomeMeQueryVariables, MostViewedQuery, MostViewedQueryVariables } from "./Home.graph.generated";

const GET_ME: TypedDocumentNode<HomeMeQuery, HomeMeQueryVariables> = gql`
  query HomeMe {
    me {
      watchedListings {
        listing {
          id
          title
          price
          images {
            id
            main
          }
          status {
            id
          }
        }
      }
      recentlyViewed {
        id
        title
        price
        images {
          id
          main
        }
      }
      listings {
        id
        title
        createdDate
        price
        postageCost
        hasDelivery
        hasCollection
        viewCount
        watchCount
        images {
          id
          main
        }
        status {
          id
        }
      }
    }
  }
`;

const GET_MOST_VIEWED: TypedDocumentNode<MostViewedQuery, MostViewedQueryVariables> = gql`
  query MostViewed {
    mostViewed {
      id
      title
      price
      images {
        id
        main
      }
    }
  }
`;

export { GET_ME, GET_MOST_VIEWED };
