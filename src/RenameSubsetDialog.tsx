import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from "@mui/material";
import { useState, useEffect } from "react";

interface RenameSubsetDialogProps {
  open: boolean;
  onClose: () => void;
  onRename: (name: string) => void;
  currentName: string;
}

export function RenameSubsetDialog({ open, onClose, onRename, currentName }: RenameSubsetDialogProps) {
  const [name, setName] = useState(currentName);

  useEffect(() => {
    setName(currentName);
  }, [currentName, open]);

  const handleRename = () => {
    onRename(name);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Rename Subset</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          label="Subset Name"
          type="text"
          fullWidth
          variant="standard"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleRename}>Rename</Button>
      </DialogActions>
    </Dialog>
  );
}