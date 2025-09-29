import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";

interface DeleteSubsetDialogProps {
  open: boolean;
  onClose: () => void;
  onDelete: () => void;
  subsetName: string;
}

export function DeleteSubsetDialog({ open, onClose, onDelete, subsetName }: DeleteSubsetDialogProps) {
  const handleDelete = () => {
    onDelete();
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Delete Subset</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Are you sure you want to delete the subset "{subsetName}"? This action cannot be undone.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleDelete} color="error">Delete</Button>
      </DialogActions>
    </Dialog>
  );
}