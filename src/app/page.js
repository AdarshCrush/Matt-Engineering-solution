'use client'
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation";
 

export default function layout(){
  const router = useRouter()
  const [todoData,setTodoData]=useState([])
 

  const fetchTodoData = async()=>{
    try {
        const response = await fetch('/api/todolist')
         const data = await response.json()
        setTodoData(data.todos)
    } catch (error) {
         console.error('Failed to fetch users:', error)
    
    }
}


const handleMuted = (id)=>{
  setTodoData(todoData.map((item)=>{
    if(item.id ==id){
      return {...item,istextMuted:!item.istextMuted}
    }
    return item
  }))
}
 
const handleDelete = async(id)=>{
   
  try {
    const res = await fetch(`/api/todolist/${id}`,{
      method:'DELETE'
    })
    if(res.ok){
      setTodoData(todoData.filter((e)=>e.id !== id))
     console.log('deleted sucess');
     
    }
  } catch (error) {
            console.error('Failed to create todo:', error.response.data.message)

  }
}

useEffect(()=>{
fetchTodoData()
},[])
    return <>
    <div className="px-0 py-8">
        <div className="flex  flex-wrap gap-3 px-2  align-center   ">
             
           {
            todoData.map((item)=>{
              return  <div  className={`bg-gray-200 p-3 rounded-lg text-black ` }  >
                    <div
                      className= {` w-75 h-40 overflow-auto ${item.istextMuted?'line-through':''}`}
                    >
                      <label className="flex  items-center space-x-2 mb-2">
                        <input
                          type="checkbox"
                           onClick={()=>handleMuted(item.id)}
                          className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                        />
                         <div className="flex justify-between w-full">
                            <h6 className="text-gray-900 text-sm">Completed</h6>
                        <h6 className="text-black font-bold text-[12px] pr-2"> {new Date(item.createdAt).toDateString()}</h6>
                         </div>
                      </label>
                      <h1 className="text-xl pb-4 font-bold"> { item.title}</h1>
                      <p className="text-sm">{ item.notes}</p>
                    </div>
                    <div className="flex gap-3 justify-end p-4">
                      <button
                   onClick={()=>router.push(`/edit/${item.id}`)}
                        className="hover:text-blue-400"
                      >
                        <i className="fa-solid fa-pen" ></i> Edit
                      </button>
                      <button
                  
                        className="hover:text-red-400"
                        onClick={()=>handleDelete(item.id)}
                      >
                        <i className="fa-solid fa-trash" ></i> Delete
                      </button>
                    </div>
                  </div>
            })
           }      
                
            </div>
      {/* <footer>
        <div>
          <i className="fa-brands fa-facebook"></i>
          <i className="fa-brands fa-twitter"></i>
          <i className="fa-brands fa-whatsapp"></i>
          <i className="fa-brands fa-instagram"></i>
        </div>
      </footer> */}
     </div>
    </>

}