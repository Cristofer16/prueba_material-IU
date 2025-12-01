import { useState } from 'react'
import './App.css'
import { Button, Typography } from '@mui/material'
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SendIcon from '@mui/icons-material/Send';

function App() {
  return (
    <>
      <h1>Hello, World!</h1>
      <Button variant="contained" color="primary">
        Primer Boton
      </Button><br />
      <AcUnitIcon sx={{ fontSize: 100 }} />
      <br />
      <br />
      <Button variant="contained" color="primary" endIcon={<SendIcon />}>
        Enviar
      </Button>
      
      <Typography variant="h1" component="h2" gutterBottom>
        Hola, soy una tipografia de MUI
      </Typography>
    </>
  )
}

export default App
