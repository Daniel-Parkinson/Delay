import "./Home.scss";
import { useQuery } from "@apollo/client/react";
import ListingSlider from "../../shared/ListingSlider/ListingSlider";
import { GET_ME, GET_MOST_VIEWED } from "./Home.graph";
import LoadingSpinner from "../../shared/LoadingSpinner/LoadingSpinner";

function Home() {
  const me = useQuery(GET_ME);
  const mostViewed = useQuery(GET_MOST_VIEWED);

  if(me.loading || mostViewed.loading) return <LoadingSpinner />

  let loggedInSliders = (<></>);

  if(!me.error) {
    let watchedListings;

    if (me.data.me && me.data.me.watchedListings)
      watchedListings = [...new Set(me.data.me.watchedListings.filter(x => parseInt(x.listing.status.id) === 1).map(x => x.listing))]

    console.log(watchedListings);
    
    const sellingListings = me.data.me.listings.filter(x => parseInt(x.status.id) === 1);
    const recentlyViewed = me.data.me.recentlyViewed;
    
    loggedInSliders = (
        <>
          {watchedListings && watchedListings.length ? <ListingSlider listings={watchedListings} title="Watching" /> : "" }
          {recentlyViewed && recentlyViewed.length ?<ListingSlider listings={recentlyViewed} title="Recently Viewed" /> : "" }
          {sellingListings && sellingListings.length ? <ListingSlider listings={sellingListings} title="Selling" /> : "" }
        </>
    )
  }

  return (
    <div className="home">
      {loggedInSliders}
      { mostViewed.data.mostViewed && mostViewed.data.mostViewed.length ? <ListingSlider listings={mostViewed.data.mostViewed} title="Popular" /> : "" }
    </div>
  );
}

export default Home;
