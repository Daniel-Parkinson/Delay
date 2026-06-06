import "./LinkTile.scss";
import { Listing } from "../../../types/__generated__/graphql";
import { Link } from "react-router";
import { getMainImageUrl } from "../../../helpers/Image-helpers";

function LinkTile(props: {listing: Listing}) {
  return (
    <Link className="no-decoration-link" to={"/listing/" + props.listing.id}>
      <div className="link-tile">
        <div className="bg-image"
        style={{ backgroundImage: `url(${getMainImageUrl(props.listing.id)})` }}>
          <div className="gradient">
          </div>   
          <div className="text">
            <span className="title">{props.listing.title}</span>
            <span>£{props.listing.price}</span>
          </div>
        </div>
      </div>
    </Link>
  )

}

export default LinkTile;
