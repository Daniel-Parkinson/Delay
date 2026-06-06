import { gql, TypedDocumentNode } from "@apollo/client";
import { OrderQuery, OrderQueryVariables } from "./OrderDetails.graph.generated";


const GET_ORDER: TypedDocumentNode<OrderQuery, OrderQueryVariables> = gql`
    query Order($orderId: Int) {
        order(orderId: $orderId) {
            createdDate
            id
            reference
            orderLines {
                id
                deliveryOption
                status {
                    id
                    name
                }
                listing {
                    id
                    title
                    price
                    postageCost
                }
            }
        }
    }
`

export { GET_ORDER };