import { useQuery } from "@apollo/client/react";
import { GET_WATCHED } from "./AccountWatched.graph";
import "./AccountWatched.scss"
import ListingGroup from "../../../shared/ListingGroup/ListingGroup";
import LoadingSpinner from "../../../shared/LoadingSpinner/LoadingSpinner";
import Message from "../../../shared/Message/Message";

function AccountWatched() {
    const listings = useQuery(GET_WATCHED);

    if (listings.loading) return <LoadingSpinner />

    if (listings.error) return <Message message="Unable to load your watched listings" title="Error" />

    if (!listings.data.me.watchedListings.length) return <Message message="You haven't watched any listings yet" />

    function onlyUnique(value, index, array) {
        return array.indexOf(value) === index;
    }

    return (
        <div className="account-watched">
            <h1 className="title">Your Watched Listings</h1>
            <div className="listings-content">    
            <ListingGroup listings={listings.data.me.watchedListings.map(x => x.listing).filter(onlyUnique)} name="Watched" />
            </div>  
        </div>
    )
}

export default AccountWatched;