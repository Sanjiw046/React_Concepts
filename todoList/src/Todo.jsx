import React, { useEffect, useState } from 'react'

const Todo = () => {
    const[tasks,setTasks] =useState(()=> JSON.parse(localStorage.getItem('tasks')) || []);
    const[taskText, setTaskText]= useState('');
    const[dueDate,setDueDate] = useState('');
    const[desp,setDesp] = useState('');
    const[taskIndex,setTaskIndex] = useState(null);


    useEffect(()=>{
        localStorage.setItem('tasks',JSON.stringify(tasks));
    },[tasks]);

    const handleAddOrUpdate = ()=>{
        if(!taskText.trim || !dueDate || !desp){
            return;
        }

        if(taskIndex===null){
            const newData = {
                title: taskText,
                date: dueDate,
                desp: desp
            }
            setTasks([...tasks,newData]);
        }
        else{
            const oldTasks = [...tasks];
            oldTasks[taskIndex] =  {
                title: taskText,
                date: dueDate,
                desp: desp
            }
            setTasks(oldTasks);
            setTaskIndex(null);
        }
        setDesp('');
        setDueDate('');
        setTaskText('');
    }

    const handleEdit = (index)=>{
        setDesp(tasks[index].desp);
        setDueDate(tasks[index].date);
        setTaskText(tasks[index].title);
        setTaskIndex(index);
    }
    const handleDelete = (index)=>{
        const deleteData = tasks.filter((task,ind)=>{
            return ind !== index;
        })
        setTasks(deleteData);
    }

  return(
    <>
        <section className='container'>
            <div className='innerContainer'>
                <h1>Manage Task</h1>
                <div className='inputField'>
                    <input 
                        type='text' 
                        value={taskText} 
                        onChange={(e)=>setTaskText(e.target.value)}
                        placeholder='Enter Task'
                        className='inputfeild'
                    />
                   <input 
                        type='text' 
                        value={desp} 
                        onChange={(e)=>setDesp(e.target.value)}
                        placeholder='Enter Desp'
                        className='inputfeild'
                    />
                    <input
                        type='date'
                        value={dueDate}
                        onChange={(e)=> setDueDate(e.target.value)}
                        className='inputfeild'
                    />
                    <button onClick={handleAddOrUpdate}>
                        {taskIndex === null ? 'Add task' : 'update'}
                    </button>
                </div>
                <ul className='tasks'>
                    {tasks?.map((task,index)=>(
                        <li key={index}>
                            Date: {task.date}
                            <strong>{task.title}</strong>
                            <p>{task.desp}</p>
                            
                            <div className='btngrop'>
                                <button onClick={()=>handleEdit(index)}>Edit</button>
                                <button onClick={()=>handleDelete(index)}>Delete</button>
                            </div>
                            
                        </li>

                    ))}
                </ul>
            </div>
        </section>
    </>
  );
}

export default Todo