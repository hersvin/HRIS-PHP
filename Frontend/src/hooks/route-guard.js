import axios from "axios";
import { useEffect, useState } from "react";
import { Navigate } from 'react-router-dom';

export default function Protected(props){
    const [isAuth, setIsAuth] = useState(false)

    const check = async () => {
        await axios.get('/user/checkUser').then((res) => {
            setIsAuth(res.data.isAuth);
            console.log(isAuth);
        }).catch((e)=>{
            setIsAuth(false);
        });
    }
    useEffect(() => {
       return () => check();
    }, [ ]);

    console.log(isAuth);
    // return isAuth ? <>{props.component}</> : <Navigate to="/"/>;
    return isAuth;
}

