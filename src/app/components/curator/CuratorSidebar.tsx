import imgArkoLogoNew from 'figma:asset/46a7c40df42c58a640692a560d514465085e4443.png';
import { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const profileImage = 'https://images.unsplash.com/photo-1649589244330-09ca58e4fa64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NzY0Njc0M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral';

interface CuratorSidebarProps {
  activePage?: string;
  userInfo?: {
    name: string;
    role: string;
    avatarUrl?: string;
  };
  onNavigate?: (page: string) => void;
  onLogout?: () => void;
}

export function CuratorSidebar({
  activePage = 'manage-items',
  userInfo = { name: 'Sarah Chen', role: 'Staff' },
  onNavigate,
  onLogout
}: CuratorSidebarProps) {
  const navigate = useNavigate();
  const [catalogOpen, setCatalogOpen] = useState(false);

  useEffect(() => {
    if (['manage-items', 'view-item', 'add-item', 'add-document', 'edit-artifact', 'manage-condition-reports', 'add-condition-report', 'view-condition-report', 'manage-collections', 'view-collection', 'create-collection', 'add-collection-items'].includes(activePage || '')) {
      setCatalogOpen(true);
    }
  }, [activePage]);

  return (
    <div className="w-64 h-screen bg-[#1f2937] border-r border-[#364153] flex flex-col fixed left-0 top-0 overflow-y-auto z-20">
      <div className="px-4 py-[17px] border-b border-[#364153] flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="relative shrink-0 size-[40px]" data-name="image 138">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgArkoLogoNew} />
          </div>
          <div>
            <h1 className="text-white text-[17px] leading-[28px]">Curator Dashboard</h1>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {/* Catalog */}
        <div>
          <button
            onClick={() => setCatalogOpen(!catalogOpen)}
            className={`w-full flex items-center justify-between gap-4 px-4 py-2.5 rounded-lg transition-colors ${
              catalogOpen || ['manage-items', 'add-item', 'add-document', 'manage-condition-reports', 'manage-collections'].includes(activePage || '')
                ? 'bg-[rgba(106,114,130,0.2)] text-[#f3f4f6]'
                : 'text-[#f3f4f6] hover:bg-[rgba(106,114,130,0.15)]'
            }`}
          >
            <div className="flex items-center gap-4">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 16 16">
                <path d="M2 12C1.82319 12 1.65362 11.9298 1.5286 11.8047C1.40357 11.6797 1.33333 11.5101 1.33333 11.3333V2.66667C1.33333 2.48986 1.40357 2.32029 1.5286 2.19526C1.65362 2.07024 1.82319 2 2 2H5.33333C6.04058 2 6.71885 2.28095 7.21895 2.78105C7.71905 3.28115 8 3.95942 8 4.66667C8 3.95942 8.28095 3.28115 8.78105 2.78105C9.28115 2.28095 9.95942 2 10.6667 2H14C14.1768 2 14.3464 2.07024 14.4714 2.19526C14.5964 2.32029 14.6667 2.48986 14.6667 2.66667V11.3333C14.6667 11.5101 14.5964 11.6797 14.4714 11.8047C14.3464 11.9298 14.1768 12 14 12H10C9.46957 12 8.96086 12.2107 8.58579 12.5858C8.21071 12.9609 8 13.4696 8 14C8 13.4696 7.78929 12.9609 7.41421 12.5858C7.03914 12.2107 6.53043 12 6 12H2Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                <path d="M8 10C9.10457 10 10 9.10457 10 8C10 6.89543 9.10457 6 8 6C6.89543 6 6 6.89543 6 8C6 9.10457 6.89543 10 8 10Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
              </svg>
              <span className="text-[13px] font-semibold">Catalog</span>
            </div>
            {catalogOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>

          {catalogOpen && (
          <div className="relative ml-6 mt-1 space-y-1">
            <button
              onClick={() => onNavigate?.('manage-items')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors relative ${
                activePage === 'manage-items'
                  ? 'text-[#f3f4f6]'
                  : 'text-[#f3f4f6] hover:bg-[rgba(106,114,130,0.15)]'
              }`}
            >
              <div className="absolute left-[-8px] top-0 h-5 w-px bg-[rgba(106,114,130,0.3)]" />
              <div className="absolute left-[-8px] top-1/2 w-2 h-px bg-[rgba(106,114,130,0.3)]" />
              <div className="absolute left-[-8px] top-1/2 bottom-0 w-px bg-[rgba(106,114,130,0.3)]" />
              <svg className="w-4 h-4 flex-shrink-0 ml-2" fill="none" viewBox="0 0 16 16">
                <path d="M6.44733 2.75733C6.48407 2.37089 6.66356 2.01203 6.95073 1.75085C7.23791 1.48968 7.61215 1.34495 8.00033 1.34495C8.38852 1.34495 8.76275 1.48968 9.04993 1.75085C9.33711 2.01203 9.5166 2.37089 9.55333 2.75733C9.57541 3.00697 9.65731 3.24761 9.79209 3.45889C9.92687 3.67017 10.1106 3.84587 10.3276 3.97112C10.5447 4.09636 10.7888 4.16747 11.0391 4.17841C11.2895 4.18936 11.5388 4.13982 11.766 4.034C12.1187 3.87385 12.5184 3.85068 12.8873 3.96899C13.2562 4.0873 13.5679 4.33863 13.7617 4.67407C13.9555 5.00951 14.0175 5.40505 13.9358 5.78371C13.854 6.16238 13.6343 6.49708 13.3193 6.72267C13.1143 6.86656 12.9468 7.05774 12.8313 7.28002C12.7157 7.50229 12.6554 7.74914 12.6554 7.99967C12.6554 8.2502 12.7157 8.49704 12.8313 8.71932C12.9468 8.94159 13.1143 9.13277 13.3193 9.27667C13.6343 9.50226 13.854 9.83695 13.9358 10.2156C14.0175 10.5943 13.9555 10.9898 13.7617 11.3253C13.5679 11.6607 13.2562 11.912 12.8873 12.0303C12.5184 12.1487 12.1187 12.1255 11.766 11.9653C11.5388 11.8595 11.2895 11.81 11.0391 11.8209C10.7888 11.8319 10.5447 11.903 10.3276 12.0282C10.1106 12.1535 9.92687 12.3292 9.79209 12.5404C9.65731 12.7517 9.57541 12.9924 9.55333 13.242C9.5166 13.6284 9.33711 13.9873 9.04993 14.2485C8.76275 14.5097 8.38852 14.6544 8.00033 14.6544C7.61215 14.6544 7.23791 14.5097 6.95073 14.2485C6.66356 13.9873 6.48407 13.6284 6.44733 13.242C6.4253 12.9923 6.3434 12.7515 6.20858 12.5402C6.07376 12.3288 5.88998 12.1531 5.67282 12.0278C5.45566 11.9026 5.21151 11.8315 4.96105 11.8206C4.71059 11.8097 4.4612 11.8594 4.234 11.9653C3.88126 12.1255 3.48155 12.1487 3.11267 12.0303C2.74378 11.912 2.43211 11.6607 2.23832 11.3253C2.04453 10.9898 1.98248 10.5943 2.06424 10.2156C2.146 9.83695 2.36573 9.50226 2.68067 9.27667C2.88575 9.13277 3.05315 8.94159 3.16873 8.71932C3.2843 8.49704 3.34464 8.2502 3.34464 7.99967C3.34464 7.74914 3.2843 7.50229 3.16873 7.28002C3.05315 7.05774 2.88575 6.86656 2.68067 6.72267C2.36618 6.49696 2.14683 6.1624 2.06527 5.78399C1.9837 5.40558 2.04598 5.00981 2.23999 4.67407C2.434 4.33833 2.74609 4.08705 3.11533 3.96933C3.34383 3.86399 3.59422 3.81485 3.84557 3.8261C4.09693 3.83735 4.3419 3.90872 4.55928 4.034C4.77701 4.1591 4.96124 4.33488 5.09627 4.54638C5.2313 4.75789 5.3132 4.99889 5.33507 5.24887L5.33509 5.24892C5.35737 5.4987 5.43966 5.73935 5.57509 5.95057C5.71053 6.16178 5.89511 6.33725 6.11331 6.46187C6.33151 6.58649 6.57697 6.65681 6.82869 6.66692C7.08041 6.67703 7.33079 6.62668 7.55819 6.52017L7.55823 6.52015C7.78481 6.41379 8.01269 6.35293 8.2468 6.34409C8.4809 6.33524 8.71513 6.37808 8.92687 6.468C9.13862 6.55792 9.32054 6.69109 9.45977 6.85521C9.59899 7.01933 9.6924 7.20866 9.73259 7.41067" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                <path d="M8 10C9.10457 10 10 9.10457 10 8C10 6.89543 9.10457 6 8 6C6.89543 6 6 6.89543 6 8C6 9.10457 6.89543 10 8 10Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
              </svg>
              <span className="text-[13px] font-semibold">Manage Items</span>
            </button>

            <button
              onClick={() => onNavigate?.('manage-condition-reports')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors relative ${
                activePage === 'manage-condition-reports' || activePage === 'add-condition-report'
                  ? 'text-[#f3f4f6]'
                  : 'text-[#d1d5dc] hover:bg-[rgba(106,114,130,0.15)]'
              }`}
            >
              <div className="absolute left-[-8px] top-0 h-5 w-px bg-[rgba(106,114,130,0.3)]" />
              <div className="absolute left-[8px] top-0 h-1/2 w-px bg-[rgba(106,114,130,0.3)]" />
              <div className="absolute left-[8px] top-1/2 w-2 h-px bg-[rgba(106,114,130,0.3)]" />
              <svg className="w-4 h-4 flex-shrink-0 ml-[18px]" fill="none" viewBox="0 0 16 16">
                <path d="M13.3333 8.66667C13.3333 12 11 13.6667 8.22667 14.6333C8.08144 14.6825 7.92369 14.6802 7.78 14.6267C5 13.6667 2.66667 12 2.66667 8.66667V4C2.66667 3.82319 2.7369 3.65362 2.86193 3.5286C2.98695 3.40357 3.15652 3.33333 3.33333 3.33333C4.66667 3.33333 6.33333 2.53333 7.49333 1.52C7.63457 1.39933 7.81424 1.33303 8 1.33303C8.18576 1.33303 8.36543 1.39933 8.50667 1.52C9.67333 2.54 11.3333 3.33333 12.6667 3.33333C12.8435 3.33333 13.013 3.40357 13.1381 3.5286C13.2631 3.65362 13.3333 3.82319 13.3333 4V8.66667Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
              </svg>
              <span className="text-[13px] font-semibold">Condition Reports</span>
            </button>

            <button
              onClick={() => onNavigate?.('manage-collections')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors relative ${
                activePage === 'manage-collections' || activePage === 'view-collection' || activePage === 'create-collection' || activePage === 'add-collection-items'
                  ? 'text-[#f3f4f6]'
                  : 'text-[#d1d5dc] hover:bg-[rgba(106,114,130,0.15)]'
              }`}
            >
              <div className="absolute left-[-8px] top-0 h-1/2 w-px bg-[rgba(106,114,130,0.3)]" />
              <div className="absolute left-[-8px] top-1/2 w-2 h-px bg-[rgba(106,114,130,0.3)]" />
              <svg className="w-4 h-4 flex-shrink-0 ml-2" fill="none" viewBox="0 0 16 16">
                <path d="M14 2H2C1.63181 2 1.33333 2.29848 1.33333 2.66667V4.66667C1.33333 5.03486 1.63181 5.33333 2 5.33333H14C14.3682 5.33333 14.6667 5.03486 14.6667 4.66667V2.66667C14.6667 2.29848 14.3682 2 14 2Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                <path d="M2.66667 5.33333V12.6667C2.66667 13.0203 2.80714 13.3594 3.05719 13.6095C3.30724 13.8595 3.64638 14 4 14H12C12.3536 14 12.6928 13.8595 12.9428 13.6095C13.1929 13.3594 13.3333 13.0203 13.3333 12.6667V5.33333" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                <path d="M6.66667 8H9.33333" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
              </svg>
              <span className="text-[13px] font-semibold">Manage Collections</span>
            </button>
          </div>
          )}
        </div>
      </nav>

      <div className="flex-shrink-0 px-4 py-4 border-t border-[#364153] bg-[#1a202c]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
              <img src={profileImage} alt={userInfo.name} className="w-full h-full object-cover" />
            </div>
            <div className="min-w-0">
              <p className="text-[14px] text-[#f3f4f6] font-medium truncate">{userInfo.name}</p>
              <p className="text-[12px] text-[#9ca3af] truncate">{userInfo.role}</p>
            </div>
          </div>
          <button
            onClick={() => {
              if (onLogout) { onLogout(); }
              navigate('/register');
            }}
            className="p-2 text-[#9ca3af] hover:text-[#f3f4f6] hover:bg-[rgba(106,114,130,0.15)] rounded-lg transition-colors flex-shrink-0"
            aria-label="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
