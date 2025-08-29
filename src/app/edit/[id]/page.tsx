'use client'

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function edit({params}){
        const {id} = params
        
     const [title,setTitle]=useState('')
    const [notes,setNotes]=useState('')
  const [loading, setLoading] = useState(false)
const router = useRouter()

const handleSubmit=async(e)=>{
    e.preventDefault()
    setLoading(true)
console.log(title);
    try {

        const response = await fetch(`/api/todolist/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, notes })
      })
      
        if(response.ok){
            setTitle('')
            setNotes('')
            router.push('/')
        }
    } catch (error) {
        console.error('Failed to create todo:', error)
    } finally {
      setLoading(false)
        
    }
}


const getData = async()=>{
    try {
        const response = await fetch(`/api/todolist/${id}`)
        const list = await response.json()
             setTitle(list.res.title)
            setNotes(list.res.notes)
             
        
    } catch (error) {
                console.error('Failed to create todo:', error)

    }
}


useEffect(()=>{
    getData()
},[])




    return <div className="flex flex-col gap-10 p-10 w-200  ">
                <h1 className="text-2xl font-bold ">Create your Todo</h1>

     <form action="submit" onSubmit={handleSubmit} className="flex flex-col gap-10">
        <div>
          <label className="block text-xl font-bold text-gray-700 mb-2">Title</label>
<input
  type="text"
  maxLength={30} value={title} onChange={(e)=>setTitle(e.target.value)}
  className="block w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-500"
/>
        </div>
        <div>
            <label htmlFor="notes" className="font-bold text-xl ">Today Task</label>
            <textarea
  className="border border-gray-300 rounded-lg p-2 w-full h-32 mt-3"
  placeholder="Write your message here..."
   onChange={(e)=>setNotes(e.target.value)}
   value={notes}
  maxLength={300}
></textarea>
        </div>
        <div className=" text-end">
          <button className="bg-green-600 hover:bg-yellow-600 text-white font-medium py-2 px-4 rounded-lg shadow" disabled={loading} type="submit">
 {loading?' Submitting...':' Submit'}
</button> 
         </div>
    </form>
    </div>
}