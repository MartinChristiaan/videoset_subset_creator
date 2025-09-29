import { AppBar, Toolbar, Typography, TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material';

interface AppBarProps {
  cameraGlobPattern: string;
  setCameraGlobPattern: (pattern: string) => void;
  videosetGlobPattern: string;
  setVideosetGlobPattern: (pattern: string) => void;
  subset: string;
  subsets: Record<string, Record<string, string[]>>;
  setSubset: (subset: string) => void;
  setCreateSubsetDialogOpen: (open: boolean) => void;
}

export function AppHeader({ cameraGlobPattern, setCameraGlobPattern, videosetGlobPattern, setVideosetGlobPattern, subset, subsets, setSubset, setCreateSubsetDialogOpen }: AppBarProps) {
  return (
    <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 2 }}>
      <Toolbar>
        <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
          Videoset Subset Creator
        </Typography>
        <TextField
          label="Videoset Filter"
          variant="outlined"
          size="small"
          sx={{ mr: 2, backgroundColor: 'white', borderRadius: 1 }}
          value={videosetGlobPattern}
          onChange={(e) => setVideosetGlobPattern(e.target.value)}
          placeholder="set*" />
        <TextField
          label="Camera Filter"
          variant="outlined"
          size="small"
          sx={{ mr: 2, backgroundColor: 'white', borderRadius: 1 }}
          value={cameraGlobPattern}
          onChange={(e) => setCameraGlobPattern(e.target.value)}
          placeholder="cam*" />
        <FormControl size="small" sx={{ minWidth: 200, backgroundColor: 'white', borderRadius: 1 }}>
          <InputLabel>Subset</InputLabel>
          <Select
            value={subset}
            label="Subset"
            onChange={(e) => {
              if (e.target.value === 'new') {
                setCreateSubsetDialogOpen(true);
              } else {
                setSubset(e.target.value as string);
              }
            }}
          >
            <MenuItem value="">
              <em>None</em>
            </MenuItem>
            <MenuItem value={"new"}>Create New Subset</MenuItem>
            {Object.keys(subsets).map((subsetName) => (
              <MenuItem key={subsetName} value={subsetName}>{subsetName}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Toolbar>
    </AppBar>
  );
}