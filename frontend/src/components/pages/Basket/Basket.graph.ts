import { gql, TypedDocumentNode } from "@apollo/client";
import { BasketListingsQuery, BasketListingsQueryVariables, CreateOrderLineMutation, CreateOrderLineMutationVariables, CreateOrderMutation, CreateOrderMutationVariables } from "./Basket.graph.generated";


const BASKET_LISTINGS: TypedDocumentNode<BasketListingsQuery, BasketListingsQueryVariables> = gql`
    query BasketListings {
        me {
            basketListings {
                id,
                title,
                price,
                postageCost,
                hasCollection,
                hasDelivery
            }
        }
    }
`

const CREATE_ORDER: TypedDocumentNode<CreateOrderMutation, CreateOrderMutationVariables> = gql`
    mutation CreateOrder {
        createOrder
    }
`

const CREATE_ORDER_LINE: TypedDocumentNode<CreateOrderLineMutation, CreateOrderLineMutationVariables> = gql`
    mutation CreateOrderLine($listingId: Int!, $orderId: Int!, $deliveryOption: String!) {
        createOrderLine(listingId: $listingId, orderId: $orderId, deliveryOption: $deliveryOption)
    }
`



export { BASKET_LISTINGS, CREATE_ORDER, CREATE_ORDER_LINE };