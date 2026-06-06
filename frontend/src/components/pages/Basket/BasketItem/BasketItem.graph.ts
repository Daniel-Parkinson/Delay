import { gql, TypedDocumentNode } from "@apollo/client";
import { RemoveBasketItemMutation, RemoveBasketItemMutationVariables } from "./BasketItem.graph.generated";

const REMOVE_BASKET_ITEM: TypedDocumentNode<RemoveBasketItemMutation, RemoveBasketItemMutationVariables> = gql`
    mutation RemoveBasketItem($listingId: Int!) {
        removeBasketItem(listingId: $listingId)
    }
`

export { REMOVE_BASKET_ITEM };