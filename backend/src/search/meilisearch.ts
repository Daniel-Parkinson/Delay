import { Meilisearch } from 'meilisearch'

const client = new Meilisearch({
  host: process.env.MEILISEARCH_URL,
  apiKey: process.env.MEILISEARCH_KEY
})

interface SearchSettings {
  filter: string,
  limit: number,
  offset: number,
  sort: [string]
}

function SearchIndex(term: string, categoryIds: number[], hasDelivery: boolean, hasCollection: boolean, limit: number, offset: number, sortType: string) {
  let filterExpression = `statusId = 1`
  
  if(categoryIds && categoryIds.length > 0)
    filterExpression = filterExpression + ` AND categoryId IN [${[...categoryIds]}]`;

  if (hasDelivery)
    filterExpression = filterExpression + ` AND hasDelivery = true`

  if (hasCollection)
    filterExpression = filterExpression + ` AND hasCollection = true`

  const searchSettings = {
    filter: filterExpression,
    limit: limit,
    offset: offset,
  } as SearchSettings;

  if(sortType !== "")
    searchSettings.sort = [sortType]

  return client.index("listings").search(term, searchSettings);
}

export default SearchIndex;