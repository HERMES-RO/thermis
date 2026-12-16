import { useEffect, useState } from "react"

export const useAuth = ()=>{
    const [isAuthenticated,setAuthenticated] = useState<boolean>(false)
    const [isLoading, setLoading] = useState(true);
    useEffect(()=>{
        const check_access_token = async ()=>{
            const cookie  = await cookieStore.get('access_token');
        setAuthenticated(!!cookie?.value);
      setLoading(false);
        }
        check_access_token();
    },[])
    console.log("isauth",isAuthenticated)
    return {isAuthenticated,isLoading};
} 