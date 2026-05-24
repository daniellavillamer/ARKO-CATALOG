export function useCollectionFilter(
  collections: any[],
  searchQuery: string,
  sortOption: string
) {
  return { filteredCollections: collections };
}
