import { Link } from "react-router";
import "./ListingPane.scss";
import DeliveryOption from "../DeliveryOption/DeliveryOption";
import { Listing } from "../../../types/__generated__/graphql";
import { getMainImageUrl } from "../../../helpers/Image-helpers";

function ListingPane(props: { listing: Listing, containerClass?: string | undefined  }) {
  return (
    <>
      <Link className="no-decoration-link" to={"/listing/" + props.listing.id}>
        <div className={"listing-pane " + props.containerClass}>
          <div className={props.containerClass + " image"} style={{ backgroundImage: `url(${getMainImageUrl(props.listing.id)})` }}>
            <div className="gradient"></div>
          </div>
          <div className="info">
            <h1 className="listing-title">{props.listing.title}</h1>
            <span className="price">£{props.listing.price} + £{props.listing.postageCost} Postage</span>
            <div className="delivery-options">
              <DeliveryOption name="Delivery" available={props.listing.hasDelivery ?? false} fixedWidth={true}/>
              <DeliveryOption name="Collection" available={props.listing.hasCollection ?? false} fixedWidth={true} />
            </div>
          </div>
          <div className="counts">
              <div className="count count-views">
                <span className="count-name">Views</span>
                <span className="count-value">{props.listing.viewCount}</span>
              </div>
              <div className="count count-watching">
                <span className="count-name">Watching</span>
                <span className="count-value">{props.listing.watchCount}</span>
              </div>
            </div>
          </div>
      </Link>
    </>
  )
}

export default ListingPane;
