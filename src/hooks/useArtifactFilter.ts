export function useArtifactFilter(
  artifacts: any[],
  searchQuery: string,
  filters: any,
  sortOption: string
) {
  return { filteredArtifacts: artifacts, availableTags: [], availableMuseums: [] };
}
