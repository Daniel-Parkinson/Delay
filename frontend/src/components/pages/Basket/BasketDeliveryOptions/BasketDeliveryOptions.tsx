import { useState } from "react";
import "./BasketDeliveryOptions.scss"

function BasketDeliveryOptions(props: { deliveryOptionChanged, hasDelivery, hasCollection }) {
    const [deliveryOption, setDeliveryOption] = useState(props.hasDelivery ? "Delivery" : "Collection");

    function checkboxChanged(e) {
        setDeliveryOption(e.target.value);
        props.deliveryOptionChanged(e.target.value);
    }

    return (
        <div className="basket-delivery-options">
            {props.hasDelivery ?
            <div className="checkbox-group">
                <label>Delivery</label><input value="Delivery" type="checkbox" checked={deliveryOption === "Delivery" ? true : false} onChange={checkboxChanged} />
            </div>
            : "" }
            {props.hasCollection ?
            <div className="checkbox-group">
                <label>Collection</label><input value="Collection" type="checkbox" checked={deliveryOption === "Collection" ? true : false} onChange={checkboxChanged} />
            </div>
            : "" }
        </div>
    )
}

export default BasketDeliveryOptions;