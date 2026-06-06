#!/bin/sh
chmod +x /init-scripts/meilisearch-init.sh

echo "Waiting for Meilisearch"
until curl -s http://meilisearch:7700/health > /dev/null; do
  sleep 1
done

echo "Creating index"
curl -X POST "http://meilisearch:7700/indexes" \
  -H "Authorization: Bearer $MEILI_MASTER_KEY" \
  -H "Content-Type: application/json" \
  --data '{
    "uid": "listings",
    "primaryKey": "id"
  }'

echo "Setting searchable fields"
curl -X PUT "http://meilisearch:7700/indexes/listings/settings/searchable-attributes" \
  -H "Authorization: Bearer $MEILI_MASTER_KEY" \
  -H "Content-Type: application/json" \
  --data '["title", "description"]'

echo "Setting sortable fields"
curl -X PUT "http://meilisearch:7700/indexes/listings/settings/sortable-attributes" \
  -H "Authorization: Bearer $MEILI_MASTER_KEY" \
  -H "Content-Type: application/json" \
  --data '["price", "viewCount", "watchCount"]'

echo "Setting filterable fields"
curl -X PUT "http://meilisearch:7700/indexes/listings/settings/filterable-attributes" \
  -H "Authorization: Bearer $MEILI_MASTER_KEY" \
  -H "Content-Type: application/json" \
  --data '["categoryId", "hasDelivery", "hasCollection", "statusId"]'

echo "Index configuration complete"
