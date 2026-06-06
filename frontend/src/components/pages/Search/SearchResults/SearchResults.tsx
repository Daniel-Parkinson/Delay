import SellingListing from "../../../shared/ListingPane/ListingPane";
import SearchPagination from "../SearchPagination/SearchPagination";
import "./SearchResults.scss"

function SearchResults(props: { currentPage, pageCount, results }) {
    const resultItems = props.results.map(x => {
        return (
            <SellingListing containerClass="full-width" key={x.id} listing={x} />
        )
    })

    return (
        <div className="search-results">
            <div className="results-wrapper">
                {!resultItems.length ?
                    <span className="no-results">No Results</span> : resultItems}
            </div>
            <SearchPagination currentPage={props.currentPage} pageCount={props.pageCount} />
        </div>
    )
}

export default SearchResults;