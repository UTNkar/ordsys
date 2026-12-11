import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

interface HeaderDialogProps {
  openLogoutModal: boolean,
  setOpenLogoutModal: (open: boolean) => void,
  callback: () => void,
  dialogTitle: string,
  dialogContent: string,
}

export default function HeaderDialog({
  openLogoutModal,
  setOpenLogoutModal,
  callback,
  dialogTitle,
  dialogContent,
}: HeaderDialogProps) {
  const handleClickNo = () => {
    setOpenLogoutModal(false);
  };
  const handleClickYes = () => {
    setOpenLogoutModal(false);
    callback();
  };

  return (
    <Dialog
      open={openLogoutModal}
      onClose={handleClickNo}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <DialogTitle id="alert-dialog-title">
        {dialogTitle}
      </DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          {dialogContent}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClickNo}>No</Button>
        <Button onClick={handleClickYes} autoFocus>
          Yes
        </Button>
      </DialogActions>
    </Dialog>
  );
}
