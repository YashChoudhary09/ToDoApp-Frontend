import { useState ,useEffect} from 'react'
import Task from "./Task"
import AllTaskView from "./AllTaskView";
import './index.css'

// 🌟 सुधार १: कंपोनेंट का नाम Capital (SignUp) कर दिया भाई
function SignUp() {
  let [isLoginMode, setIsLoginMode] = useState(false);
  let [dataInput, setDataInput] = useState({
    name: "",
    emailId: "",
    password: "",
  });
  let [submittedData, setSubmittedData] = useState(null);

  useEffect (()=>{
    let checkTokenAndLogin = async()=>{
        let savedToken = localStorage.getItem("token");
        if(savedToken){
          try{
            let savedUser = localStorage.getItem("userData");
            if(savedUser){
              setSubmittedData(JSON.parse(savedUser))

            }

          } catch(error){
                  console.log("Login error :",error);
          }
        }
    }
    checkTokenAndLogin();
  },[])

  let handleInputData = (event) => {
    setDataInput((currValue) => {
      return ({
        ...currValue,
        [event.target.name]: event.target.value
      })
    })
  }

  let handleSubmit = async (event) => {
    event.preventDefault();

    // 🌟 सुधार २: वैलिडेशन को सही किया (अगर खाली '===' है तो अलर्ट दिखाओ)
    if (dataInput.emailId.trim() === "" || dataInput.password.trim() === "") {
      alert("Please Enter EmailId and Password!");
      return;
    }
    
    if (!isLoginMode && dataInput.name.trim() === "") {
      alert("Please Enter Name For SignUp!");
      return;
    }

    try {
      let endPoint = isLoginMode ? "login" : "signUp";
      let response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/todo/${endPoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: dataInput.name,
          emailId: dataInput.emailId,
          password: dataInput.password
        })
      })

      let result = await response.json();
      if (result.success) {
        alert(isLoginMode ? "Logged in successfully!" : "Registered successfully!");
        console.log(result.data);
        
        if (result.success) {
        
          localStorage.setItem("userData",JSON.stringify(result.data));
      
          if (result.token) {
          localStorage.setItem("token", result.token);
         
        }    setSubmittedData(result.data);
       } 
      

        setDataInput({
          name: "",
          emailId: "",
          password: ""
        })
      } else {
        alert(result.message);
      }
    } catch (error) {
      console.log("catch error:", error);
      alert("Server is not responding!");
    }
  }

  let handleLogout = ()=>{
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
    setSubmittedData(null);
  }

  return (
    <div className='flex flex-col items-center justify-start min-h-screen w-screen p-6 bg-slate-950 text-slate-100 font-sans overflow-x-hidden'>
      <h1 className='text-4xl font-black tracking-wider text-indigo-400 mb-8 mt-6 drop-shadow-md'>ToDo App</h1>
       {!submittedData ? (<form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-md bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl" id='form'>
        <h2 className="text-lg font-semibold text-slate-300 mb-2 text-center "> 
          {isLoginMode ? "Please Login to your account" : "Create new account"} 
        </h2>
        
        {/* 🌟 सुधार ३: नाम का इनपुट अब सिर्फ साइनअप मोड में ही दिखेगा (!isLoginMode) */}
        {!isLoginMode && (
          <input type="text"
            name='name'
            value={dataInput.name}
            placeholder='Enter Your Name'
            onChange={handleInputData}
            className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
          />
        )}

        <input type="text"
          name='emailId'
          value={dataInput.emailId}
          placeholder='Enter Your emailId'
          onChange={handleInputData}
          className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
        />

        <input type="password"
          name='password'
          value={dataInput.password}
          placeholder='Enter Your Password'
          onChange={handleInputData}
          className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
        />
        <button type='submit' className="w-full mt-2 py-3 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-bold rounded-xl shadow-md shadow-indigo-600/20 transition-all duration-200 cursor-pointer text-center">
          {isLoginMode ? "Login" : "Sign Up"}
        </button>
        
        <p className="text-sm text-slate-400 text-center mt-2">
          {isLoginMode ? "Don't have an account ?" : "Already have an account ?"}
          <span onClick={() => setIsLoginMode(!isLoginMode)}
            className="text-indigo-400 hover:underline cursor-pointer font-medium ml-1"
          >
            {isLoginMode ? "Sign Up here" : "Login here"}
          </span>
        </p>
      </form> ):

      (
        <div className="w-full max-w-md mt-8 bg-slate-900 p-6 rounded-2xl border border-dashed border-slate-800 animate-fade-in">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-xl font-bold text-indigo-400">Welcome, {submittedData.name}!</h1>
              <p className="text-xs text-slate-500 mt-1">{new Date().toLocaleString()}</p>
            </div>
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
          </div>
             {/* लॉगआउट बटन */}
              <button 
                onClick={handleLogout}
                className="px-4 py-1.5 bg-rose-600/20 hover:bg-rose-600 text-rose-400 hover:text-white text-xs font-bold rounded-lg border border-rose-500/30 transition-all duration-200 cursor-pointer"
              >
                Logout 🚪
              </button>
          <hr className="border-slate-800 my-4" />
          
          <div className="text-slate-300">
            <Task userId={submittedData._id} />
          </div>
        </div>
      )}
    </div>
  ) // 🌟 सुधार ४: रिटर्न का ब्रैकेट यहाँ सही से बंद हो गया भाई
}

export default SignUp;