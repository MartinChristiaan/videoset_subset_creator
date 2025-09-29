import { Box } from '@mui/material';
import { VideosetCard } from './VideosetCard';

interface MainContentProps {
  filteredVideosets: Record<string, string[]>;
  activeSubset: Record<string, string[]>;
  removeCameraFromSubset: (setName: string, camera: string) => void;
  addCameraToSubset: (setName: string, camera: string) => void;
  addAllFilteredToSubset: (setName: string, cameras: string[]) => void;
}

export function MainContent({ filteredVideosets, activeSubset, removeCameraFromSubset, addCameraToSubset, addAllFilteredToSubset }: MainContentProps) {
  const totalCameras = Object.values(filteredVideosets).reduce((sum, cameras) => sum + cameras.length, 0);
  const maxCameras = 1000;
  const ShowOnlyVideosets = totalCameras > maxCameras;

  return (
    <Box
      component="main"
      sx={{ flexGrow: 1, bgcolor: 'background.default', p: 3, mt: '64px' }}
    >
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 2 }}>
        {Object.entries(filteredVideosets).map(([setName, cameras]) => (
          <VideosetCard
            key={setName}
            setName={setName}
            cameras={cameras}
            activeSubset={activeSubset}
            removeCameraFromSubset={removeCameraFromSubset}
            addCameraToSubset={addCameraToSubset}
            addAllFilteredToSubset={addAllFilteredToSubset}
            showOnlyVideosets={ShowOnlyVideosets}
          />
        ))}
      </Box>
    </Box>
  );
}