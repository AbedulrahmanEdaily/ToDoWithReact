import React from 'react'
import { createContext } from 'react'


export const ToDoContext = createContext({
    title: "",
    details: "",
    isComplete: false
})
