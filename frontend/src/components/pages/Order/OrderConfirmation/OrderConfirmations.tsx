import { useNavigate, useSearchParams } from "react-router";
import "./OrderConfirmation.scss"

function OrderConfirmation() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    return (
        <div className="order-confirmation-container">
            <div className="order-confirmation">
                <h1>Order Confirmed</h1>
                <button onClick={() => navigate(`/account/order/${searchParams.get("orderId")}`)}>View Order</button>
            </div>
        </div>
    )
}

export default OrderConfirmation;