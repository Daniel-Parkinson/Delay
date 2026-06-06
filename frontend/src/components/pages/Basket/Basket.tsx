import { useMutation, useQuery } from "@apollo/client/react";
import "./Basket.scss"
import BasketItem from "./BasketItem/BasketItem";
import BasketSummary from "./BasketSummary/BasketSummary";
import { BASKET_LISTINGS, CREATE_ORDER, CREATE_ORDER_LINE } from "./Basket.graph";
import { useEffect, useState } from "react";
import BasketItemListing from "../../../interfaces/basket-item-listing.interface";
import { useNavigate } from "react-router";
import LoadingSpinner from "../../shared/LoadingSpinner/LoadingSpinner";
import Message from "../../shared/Message/Message";

function Basket() {
    const navigate = useNavigate();

    const [deliveryOptions, setDeliveryOptions] = useState<BasketItemListing[]>([]);

    const basketListings = useQuery(BASKET_LISTINGS);

    const [createOrder] = useMutation(CREATE_ORDER);
    const [createOrderLine] = useMutation(CREATE_ORDER_LINE);

    useEffect(() => {
        if (basketListings.loading || basketListings.error || deliveryOptions.length)
            return;

        setDeliveryOptions(basketListings.data.me.basketListings.map(x => {
            return { listingId: parseInt(x.id), deliveryOption: x.hasDelivery ? "Delivery" : "Collection"}
        }));
    }, [basketListings]);

    if (basketListings.loading) return <LoadingSpinner />

    if (basketListings.error) return <Message title="Error" message="Unable to load your basket" />

    function deliveryOptionChanged(listingId: number, option: string) {
        setDeliveryOptions([...deliveryOptions.filter(x => x.listingId != listingId),  { listingId: listingId, deliveryOption: option}]);
        console.log(deliveryOptions);
    }

    function placeOrder() {
        let orderId = 0;
        createOrder().then((res) => {
            orderId = res.data.createOrder;
            const promises = basketListings.data.me.basketListings.map(async x => {
                return await createOrderLine({variables: { listingId: parseInt(x.id), orderId: orderId, deliveryOption: deliveryOptions.filter(d => d.listingId === parseInt(x.id))[0].deliveryOption}});
            });

            return Promise.all(promises);
        }).then(() => {
            console.log("Order created");
            navigate(`/order-confirmation?orderId=${orderId}`);
        })
    }

    const listingItems = basketListings.data.me.basketListings.map(x => {
        return (
            <BasketItem deliveryOptionChanged={deliveryOptionChanged} key={x.id} listing={x} />
        )
    })

    function getPrice() {
        if (!deliveryOptions.length)
            return 0.00;

        return basketListings.data.me.basketListings.reduce(function(a, b){
            return a + (b.price + (deliveryOptions.filter(x => x.listingId === parseInt(b.id) && x.deliveryOption === "Delivery").length ? b.postageCost : 0));
        }, 0).toFixed(2);
    }

    return (
        <div className="basket-container">
            <div className="basket-items">
                {listingItems.length ? listingItems : <div className="no-basket-items"><span>You have no items in your basket</span></div>}
            </div>
            <BasketSummary placeOrder={placeOrder} itemCount={basketListings.data.me.basketListings.length} cost={getPrice()} />
        </div>
    )
}

export default Basket;