import { useQuery } from "@apollo/client/react";
import "./OrderDetails.scss"
import OrderDetailsRow from "./OrderDetailsRow/OrderDetailsRow";
import { GET_ORDER } from "./OrderDetails.graph";
import { useParams } from "react-router";
import { Order } from "../../../../types/__generated__/graphql";
import LoadingSpinner from "../../../shared/LoadingSpinner/LoadingSpinner";
import Message from "../../../shared/Message/Message";

function OrderDetails() {
    const params = useParams();

    const order = useQuery(GET_ORDER, {
        variables: { orderId: parseInt(params!.id!) }
    });

    function getPrice() {
        return order.data.order.orderLines.reduce(function(a, b) {
            return a + (b.listing.price + (b.deliveryOption === "Delivery" ? b.listing.postageCost : 0));
        }, 0).toFixed(2);
    }

    if (order.loading) return <LoadingSpinner />
    
    if (order.error) return <Message title="Error" message="Unable to retrieve order" />

    const detailRows = order.data.order.orderLines.map(x => {
        return (
            <OrderDetailsRow key={x.id} orderLine={x} />
        )
    })

    return (
        <div className="order-details-container">
            <div className="order-details">
                <div className="order-details-header">
                    <span>Order {order.data.order.reference}</span>
                    <span>{new Date((order.data.order as Order).createdDate).toLocaleDateString("en-UK")}</span>
                    <span>{order.data.order.orderLines.length} Items</span>
                    <span>£{getPrice()}</span>
                </div>
                <div className="order-details-body">
                    <div className="order-details-items">
                        {detailRows}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OrderDetails;