import { useEffect, useState } from "react";
import SignUp from "./SignUp";


function FrontPage(){
  let[splashScreen,setSplashScreen] = useState(true);
  let[thoughtScreen,setThoughtScreen] = useState(false);

  useEffect(()=>{
      // ⏱️ टाइमर १: 1 सेकंड बाद सेकंड पैराग्राफ (Thought) को दिखाओ
       let timer2 = setTimeout(()=>{
      setThoughtScreen(true);
    },1000);

    // ⏱️ टाइमर २: 4 सेकंड बाद पूरी स्प्लैश स्क्रीन हटाओ 
    // (ताकि यूजर को विचार पढ़ने के लिए १.५-२ सेकंड का समय मिले!)
    let timer1 = setTimeout(()=>{
        setSplashScreen(false);
    },4000);
 
    return ()=>{
      clearTimeout(timer1);
      clearTimeout(timer2);
    }
    
  },[])

  if(splashScreen){
    return(
        <div className="flex flex-col items-center justify-center w-screen h-screen bg-slate-950 text-white font-sans selection:bg-indigo-500">
            <p className="text-5xl md:text-6xl font-black tracking-widest text-indigo-500 mb-4 drop-shadow-lg">Todo</p>
          {/* 🌟 असली जादू: अगर thoughtScreen 'true' होगा, तभी ये नीचे वाली लाइन स्क्रीन पर आएगी */}
          {thoughtScreen && <p className="text-base md:text-lg text-slate-400 font-medium tracking-wide italic max-w-xs text-center border-t border-slate-800 pt-3">Think about your task!</p>}
        </div>
    )
  } else{
    return(
      <>
        <SignUp/>
      </>  
    )
  }
}



export default FrontPage;