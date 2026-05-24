import React, { useState, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import { CuratorSidebar } from './CuratorSidebar';
import { CuratorConditionReportPage } from './CuratorConditionReportPage';
import { CuratorEditConditionReportPage } from './CuratorEditConditionReportPage';
import { CuratorManageConditionReportsPage } from './CuratorManageConditionReportsPage';
import { CuratorViewConditionReportPage } from './CuratorViewConditionReportPage';
import { CuratorViewItemPage } from './CuratorViewItemPage';
import { CuratorManageItemsPage } from './CuratorManageItemsPage';
import { CuratorManageCollectionsPage } from './CuratorManageCollectionsPage';
import { CuratorViewCollectionPage } from './CuratorViewCollectionPage';
import { CuratorEditCollectionPage } from './CuratorEditCollectionPage';
import { CuratorEditArtifactPage } from './CuratorEditArtifactPage';
import { CuratorAddItemPage } from './CuratorAddItemPage';
import { CuratorAddDocumentPage } from './CuratorAddDocumentPage';
import { CuratorAddCollectionItemsPage } from './CuratorAddCollectionItemsPage';
import { CuratorCreateCollectionPage } from './CuratorCreateCollectionPage';
import { CuratorPreviewPage } from './CuratorPreviewPage';
import { Toaster } from '../ui/sonner';
import api from '../../lib/api';

type PageType = 'manage-items' | 'view-item' | 'manage-condition-reports' | 'add-condition-report' | 'edit-condition-report' | 'view-condition-report' | 'add-item' | 'add-document' | 'manage-collections' | 'view-collection' | 'edit-collection' | 'edit-artifact' | 'create-collection' | 'preview-item';

interface CuratorAppProps {
  user?: {
    name: string;
    email: string;
    role: string;
  };
  onLogout?: () => void;
}

export default function CuratorApp({ user, onLogout }: CuratorAppProps) {
  const location = useLocation();
  const [currentPage, setCurrentPage] = useState<PageType>('manage-items');
  const [previousPage, setPreviousPage] = useState<PageType | null>(null);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [selectedCollectionId, setSelectedCollectionId] = useState<string | null>(null);
  const [selectedCollectionItems, setSelectedCollectionItems] = useState<any[]>([]);

  const [itemsApprovalStatus, setItemsApprovalStatus] = useState<Record<string, 'Pending' | 'Approved' | 'Rejected'>>({
    'ART-2025-6041': 'Pending',
    'ART-2024-257': 'Pending Review'
  });

  const updateItemStatus = (itemId: string, status: 'Pending' | 'Approved' | 'Rejected') => {
    setItemsApprovalStatus(prev => ({
      ...prev,
      [itemId]: status
    }));
  };

  const userInfo = {
    name: user?.name || 'Sarah Chen',
    role: user?.role || 'Curator'
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page as PageType);
  };

  const navigateToPage = (newPage: PageType) => {
    setPreviousPage(currentPage);
    setCurrentPage(newPage);
  };

  const handleSaveItem = async (formData: any) => {
    try {
      await api.post('/items', {
        itemType: 'Artifact',
        title: formData.title || formData.itemID,
        color: formData.color || null,
        texture: formData.texture || null,
        height: formData.height ? parseFloat(formData.height) : null,
        width: formData.width ? parseFloat(formData.width) : null,
        length: formData.length ? parseFloat(formData.length) : null,
        acquisitionDate: formData.acquisitionDate || new Date().toISOString().split('T')[0],
        acquisitionSource: formData.acquisitionSource || null,
        remarks: formData.provenance || formData.notes || null,
        accessLevel: 'Public',
      });
      toast.success('Item saved as draft');
      setCurrentPage('manage-items');
    } catch {
      toast.error('Failed to save item');
    }
  };

  const handleSubmitItem = async (formData: any) => {
    try {
      const res = await api.post('/items', {
        itemType: 'Artifact',
        title: formData.title || formData.itemID,
        color: formData.color || null,
        texture: formData.texture || null,
        height: formData.height ? parseFloat(formData.height) : null,
        width: formData.width ? parseFloat(formData.width) : null,
        length: formData.length ? parseFloat(formData.length) : null,
        acquisitionDate: formData.acquisitionDate || new Date().toISOString().split('T')[0],
        acquisitionSource: formData.acquisitionSource || null,
        remarks: formData.provenance || formData.notes || null,
        accessLevel: 'Public',
      });
      const itemId = res.data.itemID || res.data.id;
      await api.patch(`/items/${itemId}/submit`);
      toast.success('Item submitted for review');
      setCurrentPage('manage-items');
    } catch {
      toast.error('Failed to submit item');
    }
  };

  const handleSaveDocument = async (formData: any) => {
    try {
      await api.post('/items', {
        itemType: 'Document',
        title: formData.title || formData.itemID,
        acquisitionDate: new Date().toISOString().split('T')[0],
        accessLevel: 'Public',
      });
      toast.success('Document saved');
      setCurrentPage('manage-items');
    } catch {
      toast.error('Failed to save document');
    }
  };

  const handleSaveCollection = async (collectionData: any, status: 'Pending' | 'Published') => {
    try {
      const res = await api.post('/collections', {
        collectionName: collectionData.name,
        type: collectionData.type,
        description: collectionData.description,
        establishedDate: collectionData.establishedDate,
      });
      const collectionId = res.data.collectionID || res.data.id;
      if (collectionId && collectionData.selectedItems?.length > 0) {
        const itemIDs = collectionData.selectedItems
          .map((item: any) => parseInt(item.id))
          .filter((id: number) => !isNaN(id));
        if (itemIDs.length > 0) {
          await api.post(`/collections/${collectionId}/items`, { itemIDs });
        }
      }
      if (status === 'Published' && collectionId) {
        await api.patch(`/collections/${collectionId}/publish`);
      }
      toast.success(status === 'Published' ? 'Collection published' : 'Collection saved as draft');
      setSelectedCollectionItems([]);
      setCurrentPage('manage-collections');
    } catch (error: any) {
      const msg = error?.response?.data?.message || 'Failed to save collection';
      toast.error(msg);
    }
  };

  const handleSaveConditionReport = async (data: any) => {
    try {
      const damageMap: Record<string, string> = {
        'Cracks': 'Crack', 'Tears': 'Tear', 'Stains': 'Other',
        'Discoloration': 'Discoloration', 'Missing Parts': 'Other',
        'Mold': 'Mold', 'Water Damage': 'Other', 'Insect Damage': 'Other',
        'Other': 'Other',
      };
      const selectedDamage = Array.isArray(data.damages) && data.damages.length > 0
        ? (damageMap[data.damages[0]] || 'Other')
        : (data.observedDamages || 'Crack');
      const itemIdNum = data.itemID
        ? (typeof data.itemID === 'number' ? data.itemID : parseInt(data.itemID))
        : (selectedItemId ? parseInt(selectedItemId) : null);
      const payload: any = {
        itemID: itemIdNum,
        notes: data.notes || '',
        observedDamages: selectedDamage,
        observedDamagesNotes: selectedDamage === 'Other' ? (data.observedDamagesNotes || data.notes || '') : null,
        previousRepairs: data.previousRepairs || '',
      };
      if (selectedReportId) {
        await api.patch(`/condition-reports/${selectedReportId}`, payload);
        toast.success('Condition report updated');
      } else {
        await api.post('/condition-reports', payload);
        toast.success('Condition report saved');
      }
      setSelectedReportId(null);
      navigateBack('manage-condition-reports');
    } catch {
      toast.error('Failed to save condition report');
    }
  };

  const navigateBack = (defaultPage: PageType) => {
    if (previousPage) {
      setCurrentPage(previousPage);
      setPreviousPage(null);
    } else {
      setCurrentPage(defaultPage);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'manage-items':
        return <CuratorManageItemsPage
          onViewItem={(id) => { setSelectedItemId(id); setCurrentPage('view-item'); }}
          onAddNewItem={() => setCurrentPage('add-item')}
          onEditItem={(id) => { setSelectedItemId(id); setCurrentPage('edit-artifact'); }}
          onNavigate={handleNavigate}
          onLogout={onLogout}
          userInfo={userInfo}
          itemsApprovalStatus={itemsApprovalStatus}
        />;
      case 'view-item':
        return <CuratorViewItemPage
          onBack={() => setCurrentPage('manage-items')}
          onAddConditionReport={() => navigateToPage('add-condition-report')}
          onEdit={() => setCurrentPage('edit-artifact')}
          currentStatus={itemsApprovalStatus['ART-2025-6041'] || itemsApprovalStatus['ART-2024-257']}
          itemId={selectedItemId}
        />;
      case 'add-condition-report':
        return <CuratorConditionReportPage
          onBack={() => navigateBack('manage-condition-reports')}
          onCancel={() => navigateBack('manage-condition-reports')}
          onSave={handleSaveConditionReport}
          onNavigate={handleNavigate}
          onLogout={onLogout}
          itemId={selectedItemId}
        />;
      case 'edit-condition-report':
        return <CuratorEditConditionReportPage
          onBack={() => navigateBack('manage-condition-reports')}
          onCancel={() => navigateBack('manage-condition-reports')}
          onSave={handleSaveConditionReport}
          onNavigate={handleNavigate}
          onLogout={onLogout}
          reportId={selectedReportId}
        />;
      case 'view-condition-report':
        return <CuratorViewConditionReportPage
          onBack={() => setCurrentPage('manage-condition-reports')}
          onEdit={() => { setCurrentPage('edit-condition-report'); }}
          onReject={async (notes) => {
            try {
              if (selectedReportId) await api.patch(`/condition-reports/${selectedReportId}/reject`, { notes: notes || 'Rejected by curator' });
              toast.success('Report rejected');
              setCurrentPage('manage-condition-reports');
            } catch {
              toast.error('Failed to reject report');
            }
          }}
          onApprove={async () => {
            try {
              if (selectedReportId) await api.patch(`/condition-reports/${selectedReportId}/approve`);
              toast.success('Report approved');
              setCurrentPage('manage-condition-reports');
            } catch {
              toast.error('Failed to approve report');
            }
          }}
          onNavigate={handleNavigate}
          onLogout={onLogout}
          reportId={selectedReportId}
        />;
      case 'manage-condition-reports':
        return <CuratorManageConditionReportsPage
          onAddReport={(itemId) => { setSelectedItemId(itemId || null); navigateToPage('add-condition-report'); }}
          onViewReport={(reportId) => { setSelectedReportId(reportId); navigateToPage('view-condition-report'); }}
          onEditReport={(reportId) => { setSelectedReportId(reportId); navigateToPage('edit-condition-report'); }}
        />;
      case 'add-item':
        return <CuratorAddItemPage
          onBack={() => setCurrentPage('manage-items')}
          onSave={handleSaveItem}
          onSubmit={(data: any) => handleSubmitItem(data)}
          onAddConditionReport={() => navigateToPage('add-condition-report')}
          onSwitchToDocument={() => setCurrentPage('add-document')}
          onNavigate={handleNavigate}
          onLogout={onLogout}
        />;
      case 'add-document':
        return <CuratorAddDocumentPage
          onBack={() => setCurrentPage('manage-items')}
          onSave={handleSaveDocument}
          onAddConditionReport={() => setCurrentPage('add-condition-report')}
          onSwitchToArtifact={() => setCurrentPage('add-item')}
          onNavigate={handleNavigate}
          onLogout={onLogout}
        />;
      case 'manage-collections':
        return <CuratorManageCollectionsPage
          onAddCollection={() => setCurrentPage('create-collection')}
          onViewCollection={(collectionId) => { setSelectedCollectionId(collectionId); setCurrentPage('view-collection'); }}
          onEditCollection={(collectionId) => { setSelectedCollectionId(collectionId); setCurrentPage('edit-collection'); }}
        />;
      case 'view-collection':
        return <CuratorViewCollectionPage
          onBack={() => setCurrentPage('manage-collections')}
          onCancel={() => setCurrentPage('manage-collections')}
          onReject={async () => {
            try {
              if (selectedCollectionId) await api.patch(`/collections/${selectedCollectionId}/reject`, { notes: 'Rejected by curator' });
              toast.success('Collection rejected');
              setCurrentPage('manage-collections');
            } catch {
              toast.error('Failed to reject collection');
            }
          }}
          onSaveChanges={() => {}}
          onPublish={async () => {
            try {
              if (selectedCollectionId) await api.patch(`/collections/${selectedCollectionId}/publish`);
              toast.success('Collection published');
              setCurrentPage('manage-collections');
            } catch {
              toast.error('Failed to publish collection');
            }
          }}
          onAddItem={() => setCurrentPage('add-collection-items')}
          onEditCollection={() => setCurrentPage('edit-collection')}
          collectionId={selectedCollectionId}
        />;
      case 'edit-collection':
        return <CuratorEditCollectionPage
          onBack={() => setCurrentPage('manage-collections')}
          onCancel={() => setCurrentPage('manage-collections')}
          onSave={(data) => {
            (async () => {
              try {
                await api.patch(`/collections/${selectedCollectionId}`, {
                  collectionName: data.name,
                  type: data.type,
                  description: data.description,
                  establishedDate: data.establishedDate,
                });
                toast.success('Collection updated');
                setCurrentPage('manage-collections');
              } catch {
                toast.error('Failed to update collection');
              }
            })();
          }}
          onNavigate={handleNavigate}
          onLogout={onLogout}
          userInfo={userInfo}
          collectionId={selectedCollectionId}
        />;
      case 'edit-artifact':
        return <CuratorEditArtifactPage
          onBack={() => setCurrentPage('manage-items')}
          onCancel={() => setCurrentPage('manage-items')}
          onSave={(data) => {
            if (data.itemId && data.approvalStatus) {
              updateItemStatus(data.itemId, data.approvalStatus);
            }
            setCurrentPage('manage-items');
          }}
          onPreview={() => { setCurrentPage('preview-item'); }}
          onAddConditionReport={() => setCurrentPage('add-condition-report')}
          onNavigate={handleNavigate}
          onLogout={onLogout}
          onUpdateStatus={updateItemStatus}
          currentStatus={itemsApprovalStatus['ART-2025-6041']}
          itemId={selectedItemId}
        />;
      case 'create-collection':
        return <CuratorCreateCollectionPage
          onCancel={() => { setSelectedCollectionItems([]); setCurrentPage('manage-collections'); }}
          onSaveDraft={(collectionData) => handleSaveCollection(collectionData, 'Pending')}
          onPublish={(collectionData) => handleSaveCollection(collectionData, 'Published')}
          selectedItems={selectedCollectionItems}
          onNavigate={handleNavigate}
          onLogout={onLogout}
        />;
      case 'preview-item':
        return <CuratorPreviewPage
          onClose={() => setCurrentPage('edit-artifact')}
          onPublish={() => { setCurrentPage('manage-items'); }}
          onCancel={() => setCurrentPage('edit-artifact')}
        />;
      default:
        return <CuratorManageItemsPage
          onViewItem={() => setCurrentPage('view-item')}
          onAddNewItem={() => setCurrentPage('add-item')}
          onEditItem={() => setCurrentPage('edit-artifact')}
          itemsApprovalStatus={itemsApprovalStatus}
        />;
    }
  };

  const pagesWithOwnSidebar = [
    'add-item', 'add-document', 'add-condition-report', 'edit-condition-report',
    'view-condition-report', 'view-collection', 'edit-collection', 'edit-artifact',
    'create-collection'
  ];

  if (pagesWithOwnSidebar.includes(currentPage)) {
    return (
      <>
        <Toaster position="top-right" richColors toastOptions={{ style: { zIndex: 9999 } }} />
        {renderPage()}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#f9fafb] flex">
      <Toaster position="top-right" richColors toastOptions={{ style: { zIndex: 9999 } }} />
      <CuratorSidebar
        activePage={currentPage}
        userInfo={userInfo}
        onNavigate={handleNavigate}
        onLogout={onLogout}
      />
      <div className="flex-1 w-full lg:ml-64">
        {renderPage()}
      </div>
    </div>
  );
}
