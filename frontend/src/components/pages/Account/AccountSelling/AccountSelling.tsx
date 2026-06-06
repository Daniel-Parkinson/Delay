import "./AccountSelling.scss";
import { useQuery } from "@apollo/client/react";
import LoadingSpinner from "../../../shared/LoadingSpinner/LoadingSpinner.tsx";
import ListingGroup from "../../../shared/ListingGroup/ListingGroup.tsx";
import { GET_SELLING } from "./AccountSelling.graph.ts";
import { useNavigate } from "react-router";
import Message from "../../../shared/Message/Message.tsx";

function AccountSelling() {
  const sellingListings = useQuery(GET_SELLING);
  const navigate = useNavigate();

  
  if (sellingListings.loading) return <LoadingSpinner />

  if (sellingListings.error) return <Message title="Error" message="Unable to load your listings" />

  const draftListings = sellingListings.data?.me?.listings?.filter(x => parseInt(x!.status!.id) === 0);
  const activeListings = sellingListings.data?.me?.listings?.filter(x => parseInt(x!.status!.id) === 1);
  const soldListings = sellingListings.data?.me?.listings?.filter(x => parseInt(x!.status!.id) === 2);

  return (
    <>
      <div className="account-selling">
        <h1 className="title">Your Listings</h1>
        <button onClick={() => navigate("/listing/create")} className="create-listing-button">Create Listing</button>
        <div className="listings-content">     
          <ListingGroup listings={activeListings} name="Active" />
          <ListingGroup listings={draftListings} name="Draft" />
          <ListingGroup listings={soldListings} name="Sold" />
        </div>  
      </div>
    </>
  )
  
}

export default AccountSelling;
