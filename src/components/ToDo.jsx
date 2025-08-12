import { Button, Card, CardContent, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Grid, IconButton, TextField, Typography } from '@mui/material'
import CheckIcon from '@mui/icons-material/Check';
import ModeEditOutlineOutlinedIcon from '@mui/icons-material/ModeEditOutlineOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { useContext, useState } from 'react';
import { ToDoContext } from '../Context/ToDoContext';
export default function ToDo() {
    const { item, handelIsComplete, index, deleteItem, handlData } = useContext(ToDoContext)
    const [updatedToDo, setUptadetToDo] = useState(item)
    const [openDelete, setOpenDelete] = useState(false);
    const [openUpdate, setOpenUpdate] = useState(false);

    const handleClickOpenDelete = () => {
        setOpenDelete(true);
    };
    const handleClickOpenUpdate = () => {
        setOpenUpdate(true);
    };

    const handleCloseDelete = () => {
        setOpenDelete(false);
    };

    const handleCloseUpdate = () => {
        setOpenUpdate(false);
    };
    return (
        <>
            <Dialog
                fullWidth
                open={openDelete}
                onClose={handleCloseDelete}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                sx={{ direction: "rtl" }}
            >
                <DialogTitle id="alert-dialog-title">
                    {"هل أنت متأكد من عملية حذف هذه المهمة"}
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        لا يمكنك التراجع عن الحذف بعد الضغط
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDelete} sx={{ color: "red" }} autoFocus>
                        إغلاق
                    </Button>
                    <Button onClick={() => { deleteItem(index); handleCloseDelete(); }} sx={{ color: "red" }}>نعم قم بالحذف</Button>
                </DialogActions>
            </Dialog>
            <Dialog
                fullWidth
                open={openUpdate}
                onClose={handleCloseUpdate}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                sx={{ direction: "rtl" }}
            >
                <DialogTitle id="alert-dialog-title">
                    {"تعديل المهمة"}
                </DialogTitle>
                <DialogContent>
                    <TextField label={"العنوان"} fullWidth variant="standard" value={updatedToDo?.title || ""} onChange={(e) => { setUptadetToDo({ ...updatedToDo, title: e.target.value }) }} />
                    <TextField label={"التفاصيل"} fullWidth sx={{ marginTop: "25px" }} variant="standard" value={updatedToDo?.details || ""} onChange={(e) => { setUptadetToDo({ ...updatedToDo, details: e.target.value }) }} />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseUpdate} sx={{ color: "red" }}>إلغاء</Button>
                    <Button onClick={() => {
                        handlData(index, updatedToDo);
                        handleCloseUpdate()
                    }} sx={{ color: "red" }} autoFocus>
                        تعديل
                    </Button>
                </DialogActions>
            </Dialog>
            <Card sx={{ minWidth: 275, textAlign: 'center', backgroundColor: "#283593", color: "white", marginBottom: "15px", "&:hover": { boxShadow: "0px 7px 7px  rgba(0, 0, 0, 0.4) " } }}>
                <CardContent>
                    <Grid container spacing={2} columns={12}>
                        <Grid size={7}>
                            <Typography variant='h4' sx={{ textAlign: "right", mb: "15px" }}>{item.title}</Typography>
                            <Typography variant='subtitle2' sx={{ textAlign: "right" }}>{item.details}</Typography>
                        </Grid>
                        <Grid size={5} display="flex" justifyContent="space-around" alignItems="center">
                            <IconButton onClick={() => {
                                handelIsComplete(index)
                            }} sx={{ backgroundColor: item.isComplete ? "#8bc34a" : "white", color: !item.isComplete ? "#8bc34a" : "white", border: "3px solid #8bc34a", transition: "0.3s", "&:hover": { background: "#8bc34a", color: "white", boxShadow: "0px 7px 7px  rgba(0, 0, 0, 0.4) " } }} >
                                <CheckIcon />
                            </IconButton>
                            <IconButton onClick={() => {
                                handleClickOpenUpdate()
                            }} sx={{ backgroundColor: "white", color: "#1769aa", border: "3px solid #1769aa", transition: "0.3s", "&:hover": { background: "#1769aa", color: "white", boxShadow: "0px 7px 7px  rgba(0, 0, 0, 0.4) " } }} >
                                <ModeEditOutlineOutlinedIcon />
                            </IconButton>
                            <IconButton onClick={() => {
                                handleClickOpenDelete()
                            }} sx={{ backgroundColor: "white", color: "#b23c17", border: "3px solid #b23c17", transition: "0.3s", "&:hover": { background: "#b23c17", color: "white", boxShadow: "0px 7px 7px  rgba(0, 0, 0, 0.4) " } }} >
                                <DeleteOutlineOutlinedIcon />
                            </IconButton>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </>
    )
}
