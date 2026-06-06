import "./BasketSummary.scss"

function BasketSummary(props: { itemCount: number, cost: number | string, placeOrder }) {
    return (
        <div className="basket-summary">
            <span className="basket-summary-title">Summary</span>
            <div className="basket-summary-content">
                <span className="basket-summary-count">{props.itemCount} Items</span>
                <span className="basket-summary-cost">£{props.cost}</span>
            </div>
            {props.itemCount ?
                <div className="basket-summary-action">
                    <button onClick={props.placeOrder}>Order</button>
                </div>
            : "" }
        </div>
    )
}

export default BasketSummary;