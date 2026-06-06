import { useNavigate } from "react-router";
import BasketDeliveryOptions from "../BasketDeliveryOptions/BasketDeliveryOptions";
import "./BasketItem.scss"
import { getMainImageUrl } from "../../../../helpers/Image-helpers";
import { Listing } from "../../../../types/__generated__/graphql";
import { useMutation } from "@apollo/client/react";
import { REMOVE_BASKET_ITEM } from "./BasketItem.graph";

function BasketItem(props: {listing: Listing, deliveryOptionChanged}) {
    const navigate = useNavigate();

    const [removeBasketitem] = useMutation(REMOVE_BASKET_ITEM);

    function deliveryOptionChanged(option: string) {
        props.deliveryOptionChanged(parseInt(props.listing.id), option);
    }

    function remove(){
        removeBasketitem({variables: {listingId: parseInt(props.listing.id)}}).then(() => window.location.reload());
    }

    return (
        <div className="basket-item">
            <div onClick={() => navigate(`/listing/${props.listing.id}`)} className="basket-item-image" style={{ backgroundImage: `url(${getMainImageUrl(props.listing.id)})`}}></div>
            <div onClick={() => navigate(`/listing/${props.listing.id}`)} className="basket-item-details">
                <span className="basket-item-name">{props.listing.title}</span>
                <span className="basket-item-price">£{props.listing.price} + £{props.listing.postageCost} postage</span>
            </div>
            <BasketDeliveryOptions hasCollection={props.listing.hasCollection} hasDelivery={props.listing.hasDelivery} deliveryOptionChanged={deliveryOptionChanged} />
            <div onClick={remove} className="remove-button">
                <span>X</span>
            </div>
        </div>
    )
}

export default BasketItem;