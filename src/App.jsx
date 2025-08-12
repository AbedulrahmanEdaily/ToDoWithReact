
import ToDoList from './components/ToDoList'
import React from 'react'
import "./main.css"
import { createTheme, ThemeProvider } from '@mui/material'

function App() {
  const theme = createTheme({
    typography: {
      fontFamily: 'Alex, sans-serif',
      fontWeightLight: 200,
      fontWeightRegular: 300,
      fontWeightMedium: 400,
      fontWeightBold: 500,
    },
    palette: {
      primary: {
        main: "#004d40"
      },
      mode: "light"
    }
  })

  return (
    <ThemeProvider theme={theme}>
      <div style={{ height: '100%', backgroundColor: "#191b1f", direction: 'rtl' }}>
        <ToDoList />
      </div>
    </ThemeProvider>
  )
}

export default App
