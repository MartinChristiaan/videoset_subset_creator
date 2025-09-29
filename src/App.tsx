import { useState, useMemo, useEffect } from 'react';
import { Box, CssBaseline, Alert, CircularProgress } from '@mui/material';
import { minimatch } from 'minimatch';
import { CreateSubsetDialog } from './CreateSubsetDialog';
import { DeleteSubsetDialog } from './DeleteSubsetDialog';
import { RenameSubsetDialog } from './RenameSubsetDialog';
import { AppHeader } from './components/AppBar';
import { MainContent } from './components/MainContent';
import { SubsetBuilder } from './components/SubsetBuilder';
import { api } from './api';
import type { VideosetData, SubsetData } from './api';

function filterWithGlobPattern(item: string, pattern: string): boolean {
  return minimatch(item.replaceAll('/','_'), pattern)
}

function App() {
  const [subset, setSubset] = useState('');
  const [activeSubset, setActiveSubset] = useState<Record<string, string[]>>({});
  const [cameraGlobPattern, setCameraGlobPattern] = useState('*');
  const [videosetGlobPattern, setVideosetGlobPattern] = useState('*');
  const [videosets, setVideosets] = useState<VideosetData>({});
  const [subsets, setSubsets] = useState<SubsetData>({});
  const [isCreateSubsetDialogOpen, setCreateSubsetDialogOpen] = useState(false);
  const [isDeleteSubsetDialogOpen, setDeleteSubsetDialogOpen] = useState(false);
  const [isRenameSubsetDialogOpen, setRenameSubsetDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize data from API
  useEffect(() => {
    const initializeData = async () => {
      setLoading(true);
      setError(null);

      try {
        // Load videosets and subsets in parallel
        const [videosetsResponse, subsetsResponse] = await Promise.all([
          api.getVideosets(),
          api.getSubsets(),
        ]);

        if (videosetsResponse.error) {
          throw new Error(`Failed to load videosets: ${videosetsResponse.error}`);
        }
        if (subsetsResponse.error) {
          throw new Error(`Failed to load subsets: ${subsetsResponse.error}`);
        }

        if (videosetsResponse.data) {
          setVideosets(videosetsResponse.data.videosets);
        }
        if (subsetsResponse.data) {
          setSubsets(subsetsResponse.data.subsets);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to initialize data');
        console.error('Initialization error:', err);
      } finally {
        setLoading(false);
      }
    };

    initializeData();
  }, []);

  useEffect(() => {
    if (subset && subsets[subset]) {
      setActiveSubset(subsets[subset]);
    } else {
      setActiveSubset({});
    }
  }, [subset, subsets]);

  const addCameraToSubset = (setName: string, camera: string) => {
    setActiveSubset((prev) => {
      const newSubset = { ...prev };
      if (!newSubset[setName]) {
        newSubset[setName] = [];
      }
      if (!newSubset[setName].includes(camera)) {
        newSubset[setName].push(camera);
      }
      return newSubset;
    });
  };

  const removeCameraFromSubset = (setName: string, camera: string) => {
    setActiveSubset((prev) => {
      const newSubset = { ...prev };
      if (newSubset[setName]) {
        newSubset[setName] = newSubset[setName].filter((c) => c !== camera);
        if (newSubset[setName].length === 0) {
          delete newSubset[setName];
        }
      }
      return newSubset;
    });
  };

  const addAllFilteredToSubset = (setName: string, cameras: string[]) => {
    setActiveSubset((prev) => {
      const newSubset = { ...prev };
      if (!newSubset[setName]) {
        newSubset[setName] = [];
      }
      for (const camera of cameras) {
        if (!newSubset[setName].includes(camera)) {
          newSubset[setName].push(camera);
        }
      }
      return newSubset;
    });
  };

  const handleCreateSubset = async (name: string) => {
    try {
      const response = await api.createSubset(name, {});
      if (response.error) {
        setError(`Failed to create subset: ${response.error}`);
        return;
      }

      // Update local state
      setSubsets((prev) => ({ ...prev, [name]: {} }));
      setSubset(name);
      setCreateSubsetDialogOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create subset');
    }
  };

  const handleSaveSubset = async () => {
    if (!subset) return;

    try {
      const response = await api.updateSubset(subset, activeSubset);
      if (response.error) {
        setError(`Failed to save subset: ${response.error}`);
        return;
      }

      // Update local state
      setSubsets((prev) => ({ ...prev, [subset]: activeSubset }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save subset');
    }
  };

  const handleDeleteSubset = async () => {
    if (!subset) return;

    try {
      const response = await api.deleteSubset(subset);
      if (response.error) {
        setError(`Failed to delete subset: ${response.error}`);
        return;
      }

      // Update local state
      const newSubsets = { ...subsets };
      delete newSubsets[subset];
      setSubsets(newSubsets);
      setSubset('');
      setDeleteSubsetDialogOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete subset');
    }
  };

  const handleRenameSubset = async (newName: string) => {
    if (!subset || !newName || !subsets[subset]) return;

    try {
      const response = await api.renameSubset(subset, newName);
      if (response.error) {
        setError(`Failed to rename subset: ${response.error}`);
        return;
      }

      // Update local state
      const newSubsets = { ...subsets };
      newSubsets[newName] = newSubsets[subset];
      delete newSubsets[subset];
      setSubsets(newSubsets);
      setSubset(newName);
      setRenameSubsetDialogOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to rename subset');
    }
  };

  const filteredVideosets = useMemo(() => {
    let setsToProcess: Record<string, string[]> = videosets;

    // First filter videosets by name if videoset glob pattern is specified
    if (videosetGlobPattern && videosetGlobPattern !== '*') {
      const filteredSets: Record<string, string[]> = {};
      for (const setName in videosets) {
        if (minimatch(setName, videosetGlobPattern)) {
          filteredSets[setName] = videosets[setName];
        }
      }
      setsToProcess = filteredSets;
    }

    // Then filter cameras within the remaining videosets
    if (!cameraGlobPattern || cameraGlobPattern === '*') {
      return setsToProcess;
    }


    const newFilteredVideosets: Record<string, string[]> = {};
    for (const setName in setsToProcess) {
      const cameras = setsToProcess[setName];
      const filteredCameras = cameras.filter((x) => filterWithGlobPattern(x,cameraGlobPattern));
      if (filteredCameras.length > 0) {
        newFilteredVideosets[setName] = filteredCameras;
      }
    }
    return newFilteredVideosets;
  }, [cameraGlobPattern, videosetGlobPattern, videosets]);
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      {error && (
        <Alert severity="error" sx={{ position: 'fixed', top: 70, right: 16, zIndex: 9999 }}>
          {error}
        </Alert>
      )}
      <AppHeader
        cameraGlobPattern={cameraGlobPattern}
        setCameraGlobPattern={setCameraGlobPattern}
        videosetGlobPattern={videosetGlobPattern}
        setVideosetGlobPattern={setVideosetGlobPattern}
        subset={subset}
        subsets={subsets}
        setSubset={setSubset}
        setCreateSubsetDialogOpen={setCreateSubsetDialogOpen}
      />
      <CreateSubsetDialog
        open={isCreateSubsetDialogOpen}
        onClose={() => setCreateSubsetDialogOpen(false)}
        onCreate={handleCreateSubset}
      />
      <DeleteSubsetDialog
        open={isDeleteSubsetDialogOpen}
        onClose={() => setDeleteSubsetDialogOpen(false)}
        onDelete={handleDeleteSubset}
        subsetName={subset}
      />
      <RenameSubsetDialog
        open={isRenameSubsetDialogOpen}
        onClose={() => setRenameSubsetDialogOpen(false)}
        onRename={handleRenameSubset}
        currentName={subset}
      />
      <MainContent
        filteredVideosets={filteredVideosets}
        activeSubset={activeSubset}
        removeCameraFromSubset={removeCameraFromSubset}
        addCameraToSubset={addCameraToSubset}
        addAllFilteredToSubset={addAllFilteredToSubset}
      />
      <SubsetBuilder
        activeSubset={activeSubset}
        setRenameSubsetDialogOpen={setRenameSubsetDialogOpen}
        handleSaveSubset={handleSaveSubset}
        setDeleteSubsetDialogOpen={setDeleteSubsetDialogOpen}
        removeCameraFromSubset={removeCameraFromSubset}
      />
    </Box>
  );
}

export default App;