interface SearchParams {
    sortType: string,
    categoryIds: number[],
    hasDelivery: boolean,
    hasCollection: boolean,
    term: string,
    pageNumber: number,
    pageSize: number
}

export default SearchParams;