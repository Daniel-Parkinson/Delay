import { ChangeEventHandler } from "react";
import "./SearchInfo.scss"
import { useSearchParams } from "react-router";

function SearchInfo(props: { searchTerm: string, resultCount: number, sortChanged: ChangeEventHandler<HTMLSelectElement, HTMLSelectElement> }) {
    const [searchParams] = useSearchParams();
    
    const sortTypes = [
        {id: "", text: "Relevance"},
        {id: "price:asc", text: "Price Ascending"},
        {id: "price:desc", text: "Price Descending"},
        {id: "viewCount:asc", text: "Views Ascending"},
        {id: "viewCount:desc", text: "Views Descending"},
        {id: "watchCount:asc", text: "Watched Ascending"},
        {id: "watchCount:desc", text: "Watched Descending"},
    ];

    const options = sortTypes.map(x => {
        return (
            <option key={x.id} value={x.id}>{x.text}</option>
        )
    });
   
    return (
        <div className="search-info">
            <span className="search-term">{props.searchTerm}</span>
            <span className="result-count">{props.resultCount} results</span>
            <select defaultValue={searchParams.get("sortType")} onChange={props.sortChanged} className="sort-select">
                {options}
            </select>
        </div>
    )
}

export default SearchInfo;