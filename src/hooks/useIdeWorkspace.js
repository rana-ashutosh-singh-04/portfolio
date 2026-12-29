import { useState } from 'react';
import { IDE_FILES } from '../data/ideFiles.js';

const FILE_NAMES = Object.keys(IDE_FILES);

/**
 * Manages interactive state for the virtual VS Code IDE workspace:
 * open tabs, active file, Activity Bar sidebar view, and quick-open search.
 *
 * @param {(msg: string) => void} onShowToast
 */
export function useIdeWorkspace(onShowToast) {
  const [openTabs, setOpenTabs] = useState(FILE_NAMES);
  const [activeFile, setActiveFile] = useState(FILE_NAMES[0]);
  const [sidebarView, setSidebarView] = useState('explorer');
  const [searchQuery, setSearchQuery] = useState('');

  const openFile = (fileName) => {
    if (!IDE_FILES[fileName]) return;
    setOpenTabs((prev) => (prev.includes(fileName) ? prev : [...prev, fileName]));
    setActiveFile(fileName);
  };

  const closeTab = (fileName) => {
    if (openTabs.length === 1) {
      onShowToast('Keep at least one file open in the workspace');
      return;
    }
    const remaining = openTabs.filter((f) => f !== fileName);
    setOpenTabs(remaining);
    if (activeFile === fileName) {
      setActiveFile(remaining[0]);
    }
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return;
    const match = FILE_NAMES.find((f) => f.toLowerCase().includes(trimmed));
    if (match) openFile(match);
  };

  return {
    fileNames: FILE_NAMES,
    openTabs,
    activeFile,
    activeFileData: IDE_FILES[activeFile],
    sidebarView,
    setSidebarView,
    searchQuery,
    handleSearchChange,
    openFile,
    closeTab
  };
}
