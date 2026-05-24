import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import { StaffSidebar } from './StaffSidebar';
import { StaffManageItemsPage } from './StaffManageItemsPage';
import { StaffViewItemPage } from './StaffViewItemPage';
import { StaffAddItemPage } from './StaffAddItemPage';
import { CuratorAddDocumentPage } from '../curator/CuratorAddDocumentPage';
import { CuratorManageConditionReportsPage } from '../curator/CuratorManageConditionReportsPage';
import { StaffConditionReportPage } from './StaffConditionReportPage';
import { StaffEditConditionReportPage } from './StaffEditConditionReportPage';
import { StaffViewConditionReportPage } from './StaffViewConditionReportPage';
import { CuratorManageCollectionsPage } from '../curator/CuratorManageCollectionsPage';
import { CuratorViewCollectionPage } from '../curator/CuratorViewCollectionPage';
import { CuratorCreateCollectionPage } from '../curator/CuratorCreateCollectionPage';
import { StaffEditCollectionPage } from './StaffEditCollectionPage';
import { StaffEditArtifactPage } from './StaffEditArtifactPage';
import { Toaster } from '../ui/sonner';
import api from '../../lib/api';

type PageType = 'manage-items' | 'view-item' | 'manage-condition-reports' | 'add-condition-report' | 'edit-condition-report' | 'view-condition-report' | 'add-item' | 'add-document' | 'manage-collections' | 'view-collection' | 'edit-artifact' | 'create-collection' | 'edit-collection';

interface StaffAppProps {
  user?: {
    name: string;
    email: string;
    role: string;
  };
  onLogout?: () => void;
}

export default function StaffApp({ user, onLogout }: StaffAppProps) {
  const location = useLocation();
  const [currentPage, setCurrentPage] = useState<PageType>('manage-items');
  const [previousPage, setPreviousPage] = useState<PageType | null>(null);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [selectedCollectionId, setSelectedCollectionId] = useState<string | null>(null);
  const [selectedCollectionItems, setSelectedCollectionItems] = useState<any[]>([]);

  const userInfo = {
    name: user?.name || 'John Doe',
    role: user?.role || 'Staff'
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
      toast.success('Item saved');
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
      const itemId = res.data.itemID;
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
      const payload = {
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
      navigateToPage('manage-condition-reports');
    } catch {
      toast.error('Failed to save condition report');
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
      navigateToPage('manage-collections');
    } catch (error: any) {
      const msg = error?.response?.data?.message || 'Failed to save collection';
      toast.error(msg);
    }
  };

  const navigateBack = () => {
    if (previousPage) {
      setCurrentPage(previousPage);
      setPreviousPage(null);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'manage-items':
        return (
          <StaffManageItemsPage
            onViewItem={(id) => { setSelectedItemId(id); navigateToPage('view-item'); }}
            onAddNewItem={() => navigateToPage('add-item')}
            onEditItem={(id) => { setSelectedItemId(id); navigateToPage('edit-artifact'); }}
          />
        );
      case 'view-item':
        return (
          <StaffViewItemPage
            onBack={() => navigateToPage('manage-items')}
            onEdit={() => navigateToPage('edit-artifact')}
            onAddConditionReport={() => navigateToPage('add-condition-report')}
            onSaveDraft={async () => {
              try {
                if (selectedItemId) await api.patch(`/items/${selectedItemId}`, { currentStatus: 'Draft' });
                toast.success('Draft saved');
                navigateToPage('manage-items');
              } catch {
                toast.error('Failed to save draft');
              }
            }}
            onSubmitReview={async () => {
              try {
                if (selectedItemId) await api.patch(`/items/${selectedItemId}/submit`);
                toast.success('Item submitted for review');
                navigateToPage('manage-items');
              } catch {
                toast.error('Failed to submit item');
              }
            }}
            currentStatus={undefined}
            itemId={selectedItemId}
          />
        );
      case 'edit-artifact':
        return (
          <StaffEditArtifactPage
            onBack={() => navigateToPage('manage-items')}
            onCancel={() => navigateToPage('manage-items')}
            onNavigate={handleNavigate}
            itemId={selectedItemId}
          />
        );
      case 'add-item':
        return (
          <StaffAddItemPage
            onBack={() => setCurrentPage('manage-items')}
            onCancel={() => setCurrentPage('manage-items')}
            onSave={handleSaveItem}
            onSubmit={handleSubmitItem}
          />
        );
      case 'add-document':
        return (
          <CuratorAddDocumentPage
            onBack={() => setCurrentPage('manage-items')}
            onCancel={() => setCurrentPage('manage-items')}
            onSave={handleSaveDocument}
          />
        );
      case 'manage-condition-reports':
        return (
          <CuratorManageConditionReportsPage
            onViewReport={(reportId) => { setSelectedReportId(reportId); navigateToPage('view-condition-report'); }}
            onAddReport={(itemId) => { setSelectedItemId(itemId || null); navigateToPage('add-condition-report'); }}
            onEditReport={(reportId) => { setSelectedReportId(reportId); navigateToPage('edit-condition-report'); }}
            hideStats={true}
          />
        );
      case 'add-condition-report':
        return (
          <StaffConditionReportPage
            onBack={() => navigateToPage('manage-condition-reports')}
            onCancel={() => navigateToPage('manage-condition-reports')}
            onSubmit={() => navigateToPage('manage-condition-reports')}
            onSave={handleSaveConditionReport}
            hideSidebar={true}
            itemId={selectedItemId}
          />
        );
      case 'edit-condition-report':
        return (
          <StaffEditConditionReportPage
            onBack={() => navigateToPage('manage-condition-reports')}
            onCancel={() => navigateToPage('manage-condition-reports')}
            onSubmit={() => navigateToPage('manage-condition-reports')}
            hideSidebar={true}
            reportId={selectedReportId}
            onSave={handleSaveConditionReport}
          />
        );
      case 'view-condition-report':
        return (
          <StaffViewConditionReportPage
            onBack={() => navigateToPage('manage-condition-reports')}
            onEdit={() => navigateToPage('add-condition-report')}
            onNavigate={handleNavigate}
            hideSidebar={true}
            reportId={selectedReportId}
          />
        );
      case 'manage-collections':
        return (
          <CuratorManageCollectionsPage
            onViewCollection={(collectionId) => { setSelectedCollectionId(collectionId); navigateToPage('view-collection'); }}
            onAddCollection={() => navigateToPage('create-collection')}
            hideStats={true}
            isStaffMode={true}
          />
        );
      case 'view-collection':
        return (
          <CuratorViewCollectionPage
            onBack={() => navigateToPage('manage-collections')}
            onCancel={() => navigateToPage('manage-collections')}
            onSaveChanges={() => {}}
            onPublish={async () => {
              try {
                if (selectedCollectionId) await api.patch(`/collections/${selectedCollectionId}/submit`);
                toast.success('Collection submitted for approval');
                navigateToPage('manage-collections');
              } catch {
                toast.error('Failed to submit collection');
              }
            }}
            onEditCollection={() => navigateToPage('edit-collection')}
            hideSidebar={true}
            hideRejectButton={true}
            staffMode={true}
            collectionId={selectedCollectionId}
          />
        );
      case 'create-collection':
        return (
          <CuratorCreateCollectionPage
            onBack={() => navigateToPage('manage-collections')}
            onCancel={() => navigateToPage('manage-collections')}
            onSaveDraft={(collectionData) => handleSaveCollection(collectionData, 'Pending')}
            onPublish={(collectionData) => handleSaveCollection(collectionData, 'Published')}
            selectedItems={selectedCollectionItems}
          />
        );
      default:
        return (
          <StaffManageItemsPage
            onViewItem={() => navigateToPage('view-item')}
            onAddNewItem={() => navigateToPage('add-item')}
          />
        );
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#f9fafb]">
      <Toaster position="top-right" richColors toastOptions={{ style: { zIndex: 9999 } }} />
      <StaffSidebar
        activePage={currentPage}
        userInfo={userInfo}
        onNavigate={handleNavigate}
        onLogout={onLogout}
      />
      <div className="flex-1 overflow-auto ml-64">
        {renderPage()}
      </div>
    </div>
  );
}
