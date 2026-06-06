import { getMainImageUrl } from "../../../../../helpers/Image-helpers";
import { OrderLine } from "../../../../../types/__generated__/graphql";
import "./OrderDetailsRow.scss"

function OrderDetailsRow(props: { orderLine: OrderLine }) {
    return (
        <div className="order-details-row">
            <div className="image-and-title">
                <div className="image-container">
                    <img src={getMainImageUrl(props.orderLine.listing.id)}></img>
                </div>           
                <span>{props.orderLine.listing.title}</span>
            </div>
            <div className="order-details-content">
                <span>£{props.orderLine.listing.price}</span>
                {props.orderLine.deliveryOption === "Delivery" ? 
                    <span>£{props.orderLine.listing.postageCost} postage</span> : 
                    <span>Free Collection</span>
                }
                <span>{props.orderLine.status.name}</span>
            </div>
        </div>
    )
}

export default OrderDetailsRow;