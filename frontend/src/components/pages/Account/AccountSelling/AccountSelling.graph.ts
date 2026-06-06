import { TypedDocumentNode, gql } from "@apollo/client";
import { AccountSellingQuery, AccountSellingQueryVariables } from "./AccountSelling.graph.generated";

const GET_SELLING: TypedDocumentNode<AccountSellingQuery, AccountSellingQueryVariables> = gql`
  query AccountSelling {
    me {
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

export { GET_SELLING };