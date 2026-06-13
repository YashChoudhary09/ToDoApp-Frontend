import { useState, useEffect } from "react";

function AllTaskView({ userId, refreshTrigger }) {
    let [showTask, setShowTask] = useState([]);
    let[filter,setFilter] = useState("all");

    let fetchTask = async () => {
        try {
            let response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/todo/getAllTasks/${userId}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                }
            })

            let result = await response.json();
            if (result.success) {
                setShowTask(result.data)
            } else {
                alert("No any task found !");
            }

        } catch (error) {
            alert("Server error!");
            console.log("catch error :", error);
        }
    }

    useEffect(() => {
        fetchTask();
    }, [userId, refreshTrigger])

    let handleCheckBox = async (taskId) => {
        let confirmTask = confirm("Are you sure ! You have completed this task?");

        if (confirmTask) {
            try {
                let response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/todo/isDoneTrueTask/${taskId}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                })

                let result = await response.json();
                if (result.success) {
                    alert("Tasks completed successfully!");
                    fetchTask();
                } else {
                    alert("No any task found !");
                }

            } catch (error) {
                alert("Server error!");
                console.log("catch error :", error);
            }
        } else {
            alert("Please complete your task!");
        }
    }

    let handleDeleteTask = async (taskId) => {
        let confirmTask = confirm("Are you sure ! You want to delete this task?");
        
        if (confirmTask) {
            try {
                let response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/todo/deleteTask/${taskId}`, {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json"
                    }
                })

                let result = await response.json();
                if (result.success) {
                    alert("Task deleted successfully!");
                    fetchTask();
                } else {
                    alert("Task is not deleted!")
                }
            } catch (error) {
                alert("Server error!");
                console.log("Catch error:", error);
            }
        } else {
            alert("No any action by user!");
        }
    }

    let filteredTasks = showTask.filter((task)=>{
        if(filter === "completed") return task.isDone === true;
        if(filter === "pending") return task.isDone === false;
        // for "all"
        return true;
    })


    return (
       <div className="w-full max-w-md mx-auto mt-6">
            {/* ऊपर का हेडर */}
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-slate-200 tracking-wide flex items-center gap-2">
                    📂 Your Tasks 
                    <span className="text-xs bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-full">
                        {filteredTasks.length}
                    </span>
                </h2>
            </div>

            {/* 🌟 आपके बटन्स का कड़क टैलविंड डिज़ाइन और क्लिक लॉजिक */}
            <div className="flex gap-2 mb-6 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
                <button 
                    onClick={() => setFilter("all")}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all duration-200 cursor-pointer ${filter === "all" ? "bg-indigo-600 text-white shadow-md" : "text-slate-400 hover:text-slate-200"}`}
                >
                    All
                </button>
                <button 
                    onClick={() => setFilter("pending")}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all duration-200 cursor-pointer ${filter === "pending" ? "bg-amber-600 text-white shadow-md" : "text-slate-400 hover:text-slate-200"}`}
                >
                    Pending ⏳
                </button>
                <button 
                    onClick={() => setFilter("completed")}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all duration-200 cursor-pointer ${filter === "completed" ? "bg-emerald-600 text-white shadow-md" : "text-slate-400 hover:text-slate-200"}`}
                >
                    Completed ✓
                </button>
            </div>

            {/* टास्क लिस्ट */}
            {filteredTasks.length === 0 ? (
                <div className="text-center py-8 bg-slate-900/50 rounded-2xl border border-slate-800 border-dashed animate-fade-in">
                    <p className="text-slate-500 font-medium">No {filter !== "all" ? filter : ""} tasks found!</p>
                </div>
            ) : (
                <div className="flex flex-col gap-3 max-h-[400px] overflow-y-auto pr-1 custom-scrollbar">
                    {/* 🌟 अब यहाँ filteredTasks पर लूप चल रहा है भाई */}
                    {filteredTasks.map((task) => {
                        return (
                            <div 
                                key={task._id} 
                                className={`flex flex-col p-4 bg-slate-950 rounded-xl border transition-all duration-300 ${task.isDone ? "border-slate-900 opacity-60 bg-slate-900/30" : "border-slate-800 hover:border-slate-700 shadow-md"}`}
                            >
                                <div className="flex items-start justify-between w-full">
                                    <div className="flex flex-col gap-1.5 flex-1 min-w-0 mr-3">
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <h3 className={`font-semibold text-base break-words text-slate-100 ${task.isDone ? "line-through text-slate-500" : ""}`}>
                                                {task.taskName}
                                            </h3>
                                            {task.category && (
                                                <span className="text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-md bg-indigo-950 text-indigo-400 border border-indigo-900/50">
                                                    {task.category}
                                                </span>
                                            )}
                                        </div>
                                        
                                        {task.description && (
                                            <p className={`text-xs text-slate-400 break-words leading-relaxed ${task.isDone ? "line-through text-slate-600" : ""}`}>
                                                {task.description}
                                            </p>
                                        )}

                                        <span className={`text-[10px] font-medium w-max px-2 py-0.5 rounded ${task.isDone ? "bg-emerald-950/50 text-emerald-400" : "bg-amber-950/50 text-amber-400"}`}>
                                            {task.isDone ? "✓ Completed" : "⏳ Pending"}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-2 pt-1 flex-shrink-0">
                                        <input 
                                            type="checkbox" 
                                            checked={task.isDone}
                                            disabled={task.isDone}
                                            onChange={() => handleCheckBox(task._id)}
                                            className="w-5 h-5 rounded-lg border-slate-700 bg-slate-800 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-slate-900 cursor-pointer disabled:cursor-not-allowed transition-all duration-200"
                                        />
                                        <button 
                                            onClick={() => handleDeleteTask(task._id)}
                                            className="text-slate-400 hover:text-rose-400 p-1 rounded transition-colors duration-150 cursor-pointer"
                                            title="Delete Task"
                                        >
                                            🗑️
                                        </button>
                                    </div>
                                </div>

                                {task.date && (
                                    <div className="w-full text-right mt-3 border-t border-slate-900/50 pt-2">
                                        <span className="text-[10px] text-slate-500 font-medium tracking-wide">
                                            📅 {new Date(task.date).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                                        </span>
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}

export default AllTaskView;