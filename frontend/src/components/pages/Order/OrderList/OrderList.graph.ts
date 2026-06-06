import { gql, TypedDocumentNode } from "@apollo/client";
import { OrdersQuery, OrdersQueryVariables } from "./OrderList.graph.generated";

const GET_ORDERS: TypedDocumentNode<OrdersQuery, OrdersQueryVariables> = gql`
    query Orders {
        me {
            orders {
                id
                createdDate
                reference
                orderLines {
                    id
                    listing {
                        id
                        title
                        price
                        postageCost
                    }
                    deliveryOption
                }
            }
        }
    }
`

export { GET_ORDERS };