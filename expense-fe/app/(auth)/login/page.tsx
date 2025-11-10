"use client"
import { useRouter } from "next/navigation";
import { useState, ChangeEvent, useEffect } from "react";

export default function Login() {
    const [loginCreds, setLoginCreds] = useState({email: "", password:""})
    const [isLoading, setIsLoading] = useState(false)
    const [message, setMessage] = useState("")
    const router = useRouter()

    function handleChange(e: ChangeEvent<HTMLInputElement>){
        if(e.target.name === "email"){
            setLoginCreds({...loginCreds, email:e.target.value})
        } else {
            setLoginCreds({...loginCreds, password: e.target.value})
        }
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault()
        setIsLoading(true)
        try {
            const login = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
            {
                method:"POST",
                headers: {
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(loginCreds)
            },
        ) 
        const data = await login.json();
        console.log(data)
        if(!data.success){
            setMessage(data.message)
            setIsLoading(false);
        }
        document.cookie=`token=${data.data.data.token}; path=/; max-age=86400`
        setIsLoading(false)

        router.push("/home")
        } catch (error) {
            setIsLoading(false)
            console.log(error)
        }
      
    }

    useEffect(()=> {
        const allCookies = document.cookie;
        const match = allCookies.match(/(^| )token=([^;]+)/)
        if(match) router.push("/home")
    }, [router])
    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">    
            <main className="flex flex-col items-center justify-between bg-linear-to-t from-white to-gray-100 sm:items-start p-5 rounded">
                <div className="text-center w-full mb-5">
                <h4 className="text-2xl text-center text-slate-500 font-bold">Sign in with email</h4>
                <p className="text-slate-400 text-xs">Welcome to expense manager to begin please sign in.</p>
                </div>

                <form onSubmit={handleSubmit} action="" className="text-zinc-400 flex flex-col gap-4">
                    <input type="text" placeholder="email@example.com" name="email" value={loginCreds.email} onChange={(e) => handleChange(e)} className=" rounded p-2 focus:outline-0 border border-neutral-200 bg-white/50 w-md"/>
                    <input type="text" name="password" placeholder="password" value={loginCreds.password} onChange={(e) => handleChange(e)} className="rounded p-2 focus:outline-0 border border-neutral-200 bg-white/50"/>
                    <button disabled={isLoading} type="submit" className="bg-green-500 text-white p-2 rounded">Login</button>
                    {
                        message && <p className="text-red-400 text-center">{message}</p>
                    }
                </form>

            </main>
        </div>
    );
}