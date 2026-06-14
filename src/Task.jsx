import { useState } from "react"
import AllTaskView from "./AllTaskView";

function Task({userId}){
    let [taskInput,setTaskInput] = useState({
        taskName:"",
        description:"",
        category:"",
        isDone:false,
        userId:""
    })
    let [submittedData,setSubmittedData] = useState(null);
    let [refreshTrigger,setRefreshTrigger] = useState(false);
      let [loading,setLoading] = useState(false);


    let handleTaskInput = (event)=>{
        setTaskInput((currValue)=>{
           return(
            {...currValue,
                [event.target.name]:event.target.value
            }
           )
        })
    }

    let handleSubmit = async(event)=>{
        event.preventDefault();
        if(taskInput.taskName.trim() !== ""){
            setLoading(true);
            try{
                 let response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/todo/createTask`,{
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body:JSON.stringify({
                        taskName:taskInput.taskName,
                        description:taskInput.description,
                        category:taskInput.category,
                        isDone:false,
                        userId:userId
                    })
                 })

                 let result = await response.json();
                 if(result.success){
                    setSubmittedData(result.data);
                    setRefreshTrigger((prev)=>!prev);
                    setTaskInput({
                         taskName:"",
                         description:"",
                         category:"",
                         isDone:false,
                        
                    })
                 }
            } catch(error){
                console.log("catch error:",error);
                alert("Server is not responding!");
            } finally{
                setLoading(false);
            }
        } else{
            alert("Task can not be empty!");
        }
    }
   
    return(
        <div className="w-full max-w-md mx-auto">
            {/* टास्क क्रिएशन फॉर्म */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 bg-slate-900/40 p-5 rounded-2xl border border-slate-800/80">
                <h3 className="text-sm font-semibold text-indigo-400/90 uppercase tracking-wider mb-1">
                    ➕ Add New Task
                </h3>
                
                <input 
                    type="text"
                    placeholder="What needs to be done? (Task Name)"
                    name="taskName"
                    value={taskInput.taskName}
                    onChange={handleTaskInput}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all duration-200 text-sm"
                />
                
                <input 
                    type="text"
                    placeholder="Add a short description..."
                    name="description"
                    value={taskInput.description}
                    onChange={handleTaskInput}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all duration-200 text-sm"
                />
                
                <input 
                    type="text"
                    placeholder="Category (e.g., Work, Personal)"
                    name="category"
                    value={taskInput.category}
                    onChange={handleTaskInput}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all duration-200 text-sm"
                />
            <button
               type="submit"
               disabled={loading}
               className="w-full mt-1 py-2.5 bg-slate-800 hover:bg-indigo-600 border border-slate-700 hover:border-indigo-500 text-slate-200 hover:text-white font-semibold rounded-xl transition-all duration-200 active:scale-95 cursor-pointer text-sm shadow-inner flex items-center justify-center gap-2"
            >{loading ? (
        <>
            {/* बटन के अंदर छोटा स्पिनर ⏳ */}
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Saving Task...</span>
        </>
    ) : (
        "Add Task"
    )}</button>
            </form>

            {/* डिवाइडर लाइन */}
            <hr className="border-slate-800 my-6 border-dashed" />

            {/* ऑल टास्क व्यू कंपोनेंट यहाँ रेंडर होगा */}
            <AllTaskView userId={userId} refreshTrigger={refreshTrigger} />
        </div>
    )
}

export default Task;