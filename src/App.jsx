import { useState } from 'react'
import { Trash2 } from 'lucide-react';

const App = () => {
  const [Title,setTitle]=useState("")
  const [Detail,setDetail]=useState("")
  const [Task,setTask]=useState([])
  const submitHandler=(e)=>{
    e.preventDefault()

    if(Title.trim()===""){
      alert("Please enter task name");
      return;
    }
    if(Detail.trim()===""){
      alert("Please enter the description");
      return;
    }

    const copyTask=[...Task]
    copyTask.push({Title,Detail})

    setTask(copyTask)
    console.log(copyTask)

    setTitle("")
    setDetail("")
  }

  const remove=(idx)=>{
    const rmTask=[...Task]
    rmTask.splice(idx,1)
    setTask(rmTask)
  }

  return (
    <div className='h-full lg:h-screen bg-black lg:flex text-white'>
      <form className='flex flex-col items-start lg:w-1/2 gap-4 p-10' onSubmit={(e)=>{submitHandler(e)}}>
        <h1 className='text-2xl font-bold'>Add notes</h1>
        <input value={Title} onChange={(t)=>{setTitle(t.target.value)}} type="text" placeholder='Enter notes heading' className='p-4 bg-black h-8 w-full border-2 rounded-lg text-white font-medium'/>
        <textarea value={Detail} onChange={(d)=>{ setDetail(d.target.value)}} placeholder='Write details' className='p-4 h-30 w-full bg-black  border-2 rounded-lg text-white font-medium    '/>
        <button className='bg-white text-black active:bg-gray-300 px-5 py-2 rounded-lg w-full font-medium'>Add Note</button>
      </form>

      <div className='px-10 py-5 lg:border-l-2 lg:w-1/2 h-full flex flex-col'>
        <h1 className='text-2xl font-bold'>Recent Notes</h1>
        <div id="right" className=' mt-3 px-8 py-15 flex flex-wrap items-start overflow-auto h-full  gap-10'>
            {Task.map(function(props,idx){
              return (
                <div className='relative h-55 w-50 bg-white rounded-lg text-black p-2 flex flex-col'>
                  <h2 className='absolute right-5 top-3' onClick={()=>{remove(idx)}}><Trash2 size={16} strokeWidth={1.75} /></h2>
                  <h3 className='font-bold text-gray-800'>{props.Title}</h3>
                  <h4 className='font-normal leading-tight border-t-2 h-full overflow-auto pt-2'>{props.Detail}</h4>
                </div>
              )
            })}
        </div>
      </div>
    </div>
  )
}


export default App
