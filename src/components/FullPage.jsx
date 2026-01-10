import React from 'react'
import {useState} from 'react'
import TodoList from './TodoList'
import DailyPlanner from './DailyPlanner'
import { FPcontext } from '../context/FullPageContext'
import { useContext } from 'react'

const FullPage = (props) => {
  const  [isActive, setisActive] = useState(true)
  const {isFpActive,setisFpActive}=useContext(FPcontext) 
  return (<>
    
    {

        props.target=="todo-list" && isFpActive ?<TodoList />:
        props.target=="daily-planner"?<DailyPlanner/>:''    }
    </>
  )
}

export default FullPage