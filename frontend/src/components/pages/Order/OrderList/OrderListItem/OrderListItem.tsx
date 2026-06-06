import { useNavigate } from "react-router";
import "./OrderListItem.scss"
import { Order } from "../../../../../types/__generated__/graphql";

function OrderListItem(props: {order: Order}) {
    const navigate = useNavigate();

    function getPrice() {
        return props.order.orderLines.reduce(function(a, b) {
            return a + (b.listing.price + (b.deliveryOption === "Delivery" ? b.listing.postageCost : 0));
        }, 0).toFixed(2);
    }

    const orderLines = props.order.orderLines.map(x => {
        return (
            <span key={x.id}>{x.listing.title}</span>
        )
    })

    return (
        <div className="order-summary">
            <div className="order-summary-header">
                <span>Order {props.order.reference}</span>
                <span>{new Date(props.order.createdDate).toLocaleDateString("en-UK")}</span>
                <span>{props.order.orderLines.length} Items</span>
                <span>£{getPrice()}</span>
            </div>
            <div className="order-summary-body">
                <div className="order-summary-items">
                    {orderLines}
                </div>
                <button onClick={() => navigate(`/account/order/${props.order.id}`)}>View</button>
            </div>
        </div>
    )
}

export default OrderListItem;