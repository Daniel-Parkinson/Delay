import { useParams } from "react-router";
import "./ListingDetail.scss";
import { useMutation, useQuery } from "@apollo/client/react";
import LoadingSpinner from "../../shared/LoadingSpinner/LoadingSpinner";
import DeliveryOption from "../../shared/DeliveryOption/DeliveryOption";
import ListingAdminBar from "./ListingAdminBar/ListingAdminBar";
import Gallery from "../../shared/Gallery/Gallery";
import { useEffect } from "react";
import { ADD_TO_BASKET, ADD_VIEW, GET_LISTING, GET_ME, REMOVE_WATCH, WATCH_LISTING } from "./ListingDetail.graph";
import Message from "../../shared/Message/Message";

function ListingDetail() {
    let params = useParams();
    
    const listing = useQuery(GET_LISTING, { variables: { id: parseInt(params!.id!) }});
    const user = useQuery(GET_ME);

    const [addView] = useMutation(ADD_VIEW);
    const [watch] = useMutation(WATCH_LISTING, {
        refetchQueries: [ GET_ME ]
    });
    const [removeWatch] = useMutation(REMOVE_WATCH, {
        refetchQueries: [ GET_ME ]
    });
    const [addToBasket] = useMutation(ADD_TO_BASKET, {
        refetchQueries: [ GET_ME ]
    });

    useEffect(() => {
        if(!listing.data)
            return;

        addView({
            variables: {
                listingId: parseInt(listing.data!.listing!.id)
            }
        });
    }, []);


    if (listing.loading || user.loading) return <LoadingSpinner />

    if (listing.error || !listing.data?.listing) return <Message title="Error" message="No listing found" />

    function isMyListing(){
        if(!user.data) {
            return false;
        }

        if(listing.data?.listing!.author!.id === user.data!.me!.id) {
            return true;
        }

        return false;
    }

    let adminBar = isMyListing() ? (
        <>
            <ListingAdminBar listing={listing.data.listing} />
        </>
    ) : "";

    function watchListing() {
        watch({
            variables: {
                listingId: parseInt(listing.data!.listing!.id)
            }
        }).then(() => window.location.reload());
    }

    function unwatchListing() {
        removeWatch({
            variables: {
                listingId: parseInt(listing.data!.listing!.id)
            }
        }).then(() => window.location.reload());
    }

    function addListingToBasket() {
        addToBasket({
            variables: {
                listingId:parseInt(listing.data!.listing!.id)
            }
        }).then(() => window.location.reload());
    }

    let watchButton = user.data && !isMyListing() && !user.data.me.watchedListings.map(x => x.listing.id).includes(listing.data.listing.id) ? (
        <button onClick={watchListing}>Watch</button>
    ) : ""

    let unwatchButton = user.data && !isMyListing() && user.data.me.watchedListings.map(x => x.listing.id).includes(listing.data.listing.id) ? (
        <button onClick={unwatchListing}>Unwatch</button>
    ) : ""

    let buyButton = user.data && !isMyListing() && !user.data.me.basketListings.map(x => x.id).includes(listing.data.listing.id) && parseInt(listing.data.listing.status.id) === 1 ? (
        <button onClick={addListingToBasket}>Add to Basket</button>
    ) : ""

    return (
        <div className="listing-detail">
            {adminBar}
            <div className="listing">
                <div className="gallery">
                    <Gallery images={listing.data?.listing?.images!.slice().sort((a, b) => a.sortOrder - b.sortOrder)} />
                </div>
                <div className="action-bar">
                    <h1>{listing.data.listing.title}</h1>
                    <div className="buttons">
                        {watchButton}
                        {unwatchButton}
                        {buyButton}
                    </div>

                </div>
                <div className="details">
                    <div className="details-upper">
                        <span className="price">£{listing.data.listing.price} + £{listing.data.listing.postageCost} postage</span>
                        <div className="delivery-options">
                            <DeliveryOption name="Delivery" available={listing.data.listing.hasDelivery ?? false} fixedWidth={false} />
                            <DeliveryOption name="Collection" available={listing.data.listing.hasCollection ?? false} fixedWidth={false} />
                        </div>
                    </div>
                    <div className="description" dangerouslySetInnerHTML={{__html: listing.data!.listing!.description!}}>
                    </div>
                </div>
            </div>

        </div>
    )

}

export default ListingDetail;