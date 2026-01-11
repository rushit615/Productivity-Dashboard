import React from 'react'
import {useState} from 'react'
import TodoList from './TodoList'
import DailyPlanner from './DailyPlanner'
import Motivation from './Motivation'
import { FPcontext } from '../context/FullPageContext'
import { useContext } from 'react'

const FullPage = (props) => {
  const  [isActive, setisActive] = useState(true)
  const {isFpActive,setisFpActive}=useContext(FPcontext) 
  return (<>
    
     {isFpActive?
        props.target=="todo-list" ?<TodoList />:
        props.target=="daily-planner" ?<DailyPlanner/>:
        props.target=="motivation"?<Motivation/>:''   :''
      }
    </>
  )
}

export default FullPage