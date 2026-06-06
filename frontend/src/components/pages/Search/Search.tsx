import { useEffect, useState } from "react";
import "./Search.scss";
import SearchFilters from "./SearchFilters/SearchFilters";
import SearchInfo from "./SearchInfo/SearchInfo";
import SearchResults from "./SearchResults/SearchResults";
import { useSearchParams } from "react-router";
import { SEARCH_LISTINGS } from "./Search.graph";
import { useLazyQuery } from "@apollo/client/react";
import SearchParams from "../../../interfaces/search-params.interface";

function Search() {
    const [resultCount, setResultCount] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageCount, setPageCount] = useState(1);
    const [results, setResults] = useState([]);

    const [runSearch] = useLazyQuery(SEARCH_LISTINGS);

    const [searchParams, setSearchParams] = useSearchParams();

    useEffect(() => {
        const currentPageParam = Number(searchParams.get("pageNumber"));
        setCurrentPage(currentPageParam == 0 ? 1 : currentPageParam);

        const searchParameters = getSearchParams();

        runSearch({variables: {...searchParameters}}).then(x => {
            let newPageCount = Math.ceil(x.data.indexSearch.resultCount / searchParameters.pageSize)
            
            if (newPageCount === 0)
                newPageCount = 1;

            setPageCount(newPageCount);
            setResultCount(x.data.indexSearch.resultCount);
            setResults(x.data.indexSearch.listings ?? []);
        });
    }, [searchParams, currentPage]);

    function changeSort(event: React.ChangeEvent<HTMLSelectElement>) {
        event.preventDefault();
        setParameter("sortType", event.target.value);
    }

    function getSearchParams() {
        return {
            sortType: searchParams.get("sortType") ?? "",
            categoryIds: categoriesStringToArray(searchParams.get("categories")),
            hasDelivery: JSON.parse(searchParams.get("hasDelivery")),
            hasCollection: JSON.parse(searchParams.get("hasCollection")),
            pageNumber: currentPage,
            term: searchParams.get("term"),
            pageSize: 8
        } as SearchParams;
    }

    function categoriesStringToArray(categories: string): number[] {
        if(!categories)
            return [];

        return categories.split(",").map(x => Number(x));
    }

    function setParameter(key: string, value: string | boolean | number) {
        searchParams.set(key, value.toString());
        setSearchParams(searchParams);
    }

    return (
        <div className="search-container">
            <SearchInfo searchTerm={getSearchParams().term} resultCount={resultCount} sortChanged={changeSort}/>
            <div className="filter-and-results">
                <SearchFilters />
                <SearchResults currentPage={currentPage} pageCount={pageCount} results={results}/>
            </div>
        </div>
    )
}

export default Search;