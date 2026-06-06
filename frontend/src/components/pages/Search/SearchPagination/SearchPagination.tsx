import { useEffect } from "react";
import "./SearchPagination.scss"
import { useSearchParams } from "react-router";

function SearchPagination(props: {currentPage, pageCount}) {
    const [searchParams, setSearchParams] = useSearchParams();
    
    function setParameter(key: string, value: string | boolean | number) {
        searchParams.set(key, value.toString());
        setSearchParams(searchParams);
        window.scrollTo(0, 0);
    }

    useEffect(() => {
        if (props.currentPage > props.pageCount)
            setParameter("pageNumber", props.pageCount === 0 ? 1 : props.pageCount);
    }, [props.pageCount, props.currentPage])

    function goToFirstPage(){
        setParameter("pageNumber", 1);
    }

    const isLastPage = props.currentPage === props.pageCount;
    const isFirstPage = props.currentPage === 1;

    function goToLastPage(){
        setParameter("pageNumber", props.pageCount);
    }

    function goToNextPage(){
        if(isLastPage)
            return;

        setParameter("pageNumber", props.currentPage + 1)
    }

    function goToPreviousPage(){
        if(isFirstPage)
            return;

        setParameter("pageNumber", props.currentPage - 1)
    }

    return (
        <div className="search-pagination">
            <a className={isFirstPage ? "disabled" : "enabled"} onClick={() => goToPreviousPage()}><span className="symbol">&lt;</span> Previous</a>
            <a onClick={() => goToFirstPage()}>First</a>
            <span>{props.currentPage} of {props.pageCount}</span>
            <a onClick={() => goToLastPage()}>Last</a>
            <a className={isLastPage ? "disabled" : "enabled"} onClick={() => goToNextPage()}>Next <span className="symbol">&gt;</span></a>
        </div>
    )
}

export default SearchPagination;