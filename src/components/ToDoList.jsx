import React, { useEffect, useState } from 'react'
import {
    Box,
    Button,
    Card,
    CardContent,
    Container,
    CssBaseline,
    Divider,
    Typography,
    ToggleButtonGroup,
    ToggleButton,
    TextField,
    Grid,
} from '@mui/material'
import ToDo from './ToDo'
import '../main.css'
import { ToDoContext } from '../Context/ToDoContext'

export default function ToDoList() {
    // حالة المهمة الجديدة المدخلة (العنوان، التفاصيل، هل مكتملة)
    const [newTask, setNewTask] = useState({ title: '', details: '', isComplete: false })

    // قائمة المهام الحالية المخزنة
    const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem('ToDo')) || [])

    // حالة الفلتر الحالي (all, completed, notCompleted)
    const [filter, setFilter] = useState('all')

    // إضافة مهمة جديدة بعد التحقق من صحة البيانات
    function addTask() {
        if (!newTask.title.trim() || !newTask.details.trim()) return
        const updatedTasks = [...tasks, { ...newTask }]
        setTasks(updatedTasks)
        setNewTask({ title: '', details: '', isComplete: false })
    }

    // تبديل حالة إكمال المهمة (مكتملة/غير مكتملة) حسب رقم الفهرس
    function toggleTaskCompletion(taskIndex) {
        const updatedTasks = tasks.map((task, index) =>
            index === taskIndex ? { ...task, isComplete: !task.isComplete } : task
        )
        setTasks(updatedTasks)
    }

    // تصفية المهام حسب الفلتر الحالي
    let displayedTasks = tasks
    const completedTasks = tasks.filter((task) => task.isComplete)
    const incompleteTasks = tasks.filter((task) => !task.isComplete)

    if (filter === 'completed') {
        displayedTasks = completedTasks
    } else if (filter === 'notCompleted') {
        displayedTasks = incompleteTasks
    }

    // حذف مهمة حسب رقم الفهرس
    function deleteTask(taskIndex) {
        const updatedTasks = tasks.filter((_, index) => index !== taskIndex)
        setTasks(updatedTasks)
    }

    // تحديث بيانات مهمة معينة مع التحقق من صحة البيانات
    function updateTask(taskIndex, updatedTask) {
        if (!updatedTask.title.trim() || !updatedTask.details.trim()) return
        const updatedTasks = tasks.map((task, index) =>
            index === taskIndex ? { ...task, title: updatedTask.title, details: updatedTask.details } : task
        )
        setTasks(updatedTasks)
    }

    // تخزين قائمة المهام في localStorage عند كل تحديث
    useEffect(() => {
        localStorage.setItem('ToDo', JSON.stringify(tasks))
    }, [tasks])

    // تغيير حالة الفلتر عند التبديل
    function handleFilterChange(event) {
        setFilter(event.target.value)
    }

    return (
        <Container maxWidth="sm" sx={{ marginTop: '30px', direction: 'rtl' }}>
            <CssBaseline />
            <Card sx={{ minWidth: 275, textAlign: 'center' }}>
                <CardContent>
                    <Typography variant="h2" sx={{ fontWeight: '500' }}>
                        مهامي
                    </Typography>
                    <Divider sx={{ mb: '30px' }} />
                    <ToggleButtonGroup
                        sx={{ direction: 'ltr' }}
                        color="primary"
                        value={filter}
                        exclusive
                        onChange={handleFilterChange}
                        aria-label="Filter tasks"
                    >
                        <ToggleButton value="notCompleted">غير منجز</ToggleButton>
                        <ToggleButton value="completed">منجز</ToggleButton>
                        <ToggleButton value="all">الكل</ToggleButton>
                    </ToggleButtonGroup>
                    {/* صندوق عرض المهام مع تفعيل التمرير عند الحاجة */}
                    <Box sx={{ marginTop: '30px', overflowY: 'auto', maxHeight: '423px' }}>
                        {displayedTasks.map((task, index) => (
                            <ToDoContext.Provider
                                key={index}
                                value={{
                                    item: task,
                                    handelIsComplete: toggleTaskCompletion,
                                    index,
                                    deleteItem: deleteTask,
                                    handlData: updateTask,
                                }}
                            >
                                <ToDo />
                            </ToDoContext.Provider>
                        ))}
                    </Box>
                    {/* نموذج إضافة مهمة جديدة */}
                    <Grid container spacing={2}>
                        <Grid size={6}>
                            <TextField
                                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                                variant="outlined"
                                margin="normal"
                                label="أدخل عنوان المهمة"
                                fullWidth
                                value={newTask.title}
                            />
                        </Grid>
                        <Grid size={6}>
                            <TextField
                                onChange={(e) => setNewTask({ ...newTask, details: e.target.value })}
                                variant="outlined"
                                margin="normal"
                                label="أدخل تفاصيل المهمة"
                                fullWidth
                                value={newTask.details}
                            />
                        </Grid>
                    </Grid>
                    <Button
                        onClick={addTask}
                        variant="contained"
                        sx={{
                            width: '100%',
                            padding: '15px',
                            color: 'white',
                        }}
                        fullWidth
                        color="primary"
                    >
                        إضافة مهمة
                    </Button>
                </CardContent>
            </Card>
        </Container>
    )
}
