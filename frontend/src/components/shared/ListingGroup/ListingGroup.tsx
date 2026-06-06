import { Listing } from "../../../types/__generated__/graphql";
import ListingPane from "../ListingPane/ListingPane";
import "./ListingGroup.scss"

function ListingGroup(props: { name: string, listings: Listing[]}) {

    const items = props.listings.map((x) => { 
        return (
            <ListingPane key={x?.id} listing={x!}></ListingPane>
        )
    });

    if (items.length === 0) return ""

    return (
        <div className="listing-group">
            <h2>{props.name}</h2>
            <div className="listings">
                {items}
            </div>
        </div>
    )
}

export default ListingGroup;