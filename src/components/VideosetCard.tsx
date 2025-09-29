import { Card, CardHeader, CardContent, Box, Typography, Button, CardActions } from '@mui/material';

interface VideosetCardProps {
  setName: string;
  cameras: string[];
  activeSubset: Record<string, string[]>;
  removeCameraFromSubset: (setName: string, camera: string) => void;
  addCameraToSubset: (setName: string, camera: string) => void;
  addAllFilteredToSubset: (setName: string, cameras: string[]) => void;
  showOnlyVideosets?: boolean;
}

export function VideosetCard({ setName, cameras, activeSubset, removeCameraFromSubset, addCameraToSubset, addAllFilteredToSubset,showOnlyVideosets }: VideosetCardProps) {
  return (
    <Card>
      <CardHeader title={setName} />
      { !showOnlyVideosets && (
        <CardContent>
          { cameras.map((camera) => (
        <Box key={camera} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Typography>{camera}</Typography>
          {activeSubset[setName]?.includes(camera) ? (
            <Button variant="contained" size="small" color="error" onClick={() => removeCameraFromSubset(setName, camera)}>Remove</Button>
          ) : (
            <Button variant="contained" size="small" onClick={() => addCameraToSubset(setName, camera)}>Add</Button>
          )}
        </Box>
          ))}
        </CardContent>
      )}
      <CardActions>
        <Button size="small" onClick={() => addAllFilteredToSubset(setName, cameras)}>Add all filtered</Button>
      </CardActions>
    </Card>
  );
}