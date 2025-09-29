import { Drawer, Box, Typography, Button, Card, CardHeader, CardContent, Chip } from '@mui/material';

const drawerWidth = 300;

interface SubsetBuilderProps {
  activeSubset: Record<string, string[]>;
  setRenameSubsetDialogOpen: (open: boolean) => void;
  handleSaveSubset: () => void;
  setDeleteSubsetDialogOpen: (open: boolean) => void;
  removeCameraFromSubset: (setName: string, camera: string) => void;
}

export function SubsetBuilder({ activeSubset, setRenameSubsetDialogOpen, handleSaveSubset, setDeleteSubsetDialogOpen, removeCameraFromSubset }: SubsetBuilderProps) {
  return (
    <Drawer
      variant="permanent"
      anchor="right"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box', mt: '64px' },
      }}
    >
      <Box sx={{ p: 2 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Subset Builder</Typography>
        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
          <Button variant="outlined" size="small" onClick={() => setRenameSubsetDialogOpen(true)}>Rename</Button>
          <Button variant="contained" size="small" onClick={handleSaveSubset}>Save</Button>
          <Button variant="outlined" size="small" color="error" onClick={() => setDeleteSubsetDialogOpen(true)}>Delete</Button>
        </Box>
        {Object.entries(activeSubset).map(([setName, cameras]) => (
          <Card key={setName} sx={{ mb: 2 }}>
            <CardHeader title={setName} />
            <CardContent>
              {cameras.map((camera) => (
                <Chip key={camera} label={camera} onDelete={() => removeCameraFromSubset(setName, camera)} sx={{ mr: 1, mb: 1 }} />
              ))}
            </CardContent>
          </Card>
        ))}
      </Box>
    </Drawer>
  );
}