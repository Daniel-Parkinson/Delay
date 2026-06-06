import { useQuery } from "@apollo/client/react";
import "./OrderList.scss"
import OrderListItem from "./OrderListItem/OrderListItem";
import { GET_ORDERS } from "./OrderList.graph";
import LoadingSpinner from "../../../shared/LoadingSpinner/LoadingSpinner";
import Message from "../../../shared/Message/Message";

function OrderList() {
    const orders = useQuery(GET_ORDERS);

    if (orders.loading) return <LoadingSpinner />

    if (orders.error) return <Message title="Error" message="Unable to load your orders" />

    if (!orders.data.me.orders.length) return <Message message="You haven't ordered anything yet" />

    const orderItems = orders.data.me.orders.sort((a, b) => {return parseInt(b.id) - parseInt(a.id)}).map(x => {
        return (
            <OrderListItem key={x.id} order={x} />
        )
    })

    return (
        <div className="order-list">
            {orderItems}
        </div>
    )
}

export default OrderList;