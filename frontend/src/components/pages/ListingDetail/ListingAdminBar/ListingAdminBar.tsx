
import { useMutation } from "@apollo/client/react";
import { Listing } from "../../../../types/__generated__/graphql";
import "./ListingAdminBar.scss";
import { useNavigate } from "react-router";
import { DELETE_LISTING, EDIT_LISTING } from "./ListingAdminBar.graph";

function ListingAdminBar(props: {listing: Listing}) {

    const navigate = useNavigate();
    const [unpublishListing] = useMutation(EDIT_LISTING, {
        refetchQueries: "all"
    });

    const [deleteListing] = useMutation(DELETE_LISTING);
    
    const publishButton = parseInt(props!.listing!.status!.id) == 0 ? <button onClick={() => editListing(1)}>Publish</button> : "";
    const unpublishButton = parseInt(props!.listing!.status!.id) == 1 ? <button onClick={() => editListing(0)}>Unpublish</button> : "";
    const editButton = parseInt(props!.listing!.status!.id) !== 2 ? <button onClick={() => navigate(`/listing/edit/${props.listing.id}`)}>Edit</button> : "";
    const deleteButton = parseInt(props!.listing!.status!.id) !== 2 ? <button onClick={removeListing}>Delete</button> : "";

    function editListing(statusId: number){
        unpublishListing({
            variables: {
                listingId: parseInt(props.listing.id),
                listing: { statusId: statusId }
            }
        });
    }

    function removeListing(){
        deleteListing({
            variables: {
                deleteListingId: parseInt(props.listing.id)
            }
        }).then(() => {
            history.back();
        });
    }

    return (
        <div className="ListingAdminBar">
            <div className="status">
                <span>{props.listing.status?.name}</span>
            </div>
            <div className="details">
                <div className="counts">
                    <div className="count">
                        <span className="count-name">Views</span>
                        <span className="count-value">{props.listing.viewCount}</span>
                    </div>
                    <div className="count">
                        <span className="count-name">Watching</span>
                        <span className="count-value">{props.listing.watchCount}</span>
                    </div>
                </div>
                <div className="buttons">
                    {publishButton}
                    {unpublishButton}
                    {editButton}
                    {deleteButton}
                </div>           
            </div>
        </div>
    )
}

export default ListingAdminBar;
