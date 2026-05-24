import { Collection } from '../../../../data/collections';

interface CollectionInfoProps {
  collection: Collection;
}

export function CollectionInfo({ collection }: CollectionInfoProps) {
  return (
    <div className="bg-white border border-[rgba(0,0,0,0.1)] rounded-lg p-6 md:p-8 mb-12">
      <h2 className="font-['Roboto',sans-serif] text-[#0a0a0a] text-3xl font-bold mb-4">
        About This Collection
      </h2>

      <div className="space-y-6">
        <div>
          <p className="text-[#6b7280] font-['Roboto',sans-serif] text-base leading-relaxed">
            {collection.fullDescription}
          </p>
        </div>

        <div>
          <h3 className="font-['Roboto',sans-serif] text-[#0a0a0a] text-2xl font-semibold mb-3">
            Historical Context
          </h3>
          <p className="text-[#6b7280] font-['Roboto',sans-serif] text-base leading-relaxed">
            {collection.historicalContext}
          </p>
        </div>

        <div className="border-l-[3px] border-[#AC0000] pl-6 py-2 bg-[#fef2f2]">
          <p className="text-[#6b7280] font-['Roboto',sans-serif] text-base leading-relaxed italic">
            {collection.curatorialStatement}
          </p>
          <p className="text-[#9ca3af] font-['Roboto',sans-serif] text-sm mt-2">
            — {collection.curatorName}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[rgba(0,0,0,0.1)]">
          <div>
            <dt className="text-[#9ca3af] font-['Roboto',sans-serif] text-xs uppercase tracking-wide mb-1">
              Total Artifacts
            </dt>
            <dd className="text-[#0a0a0a] font-['Roboto',sans-serif] text-lg font-semibold">
              {collection.artifactIds.length}
            </dd>
          </div>
          <div>
            <dt className="text-[#9ca3af] font-['Roboto',sans-serif] text-xs uppercase tracking-wide mb-1">
              Historical Period
            </dt>
            <dd className="text-[#0a0a0a] font-['Roboto',sans-serif] text-lg font-semibold">
              {collection.historicalPeriod}
            </dd>
          </div>
          <div>
            <dt className="text-[#9ca3af] font-['Roboto',sans-serif] text-xs uppercase tracking-wide mb-1">
              Museum
            </dt>
            <dd className="text-[#0a0a0a] font-['Roboto',sans-serif] text-lg font-semibold">
              {collection.museum}
            </dd>
          </div>
        </div>
      </div>
    </div>
  );
}
