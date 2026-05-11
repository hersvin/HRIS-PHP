
import "../App.css";
import Protected from "./route-guard";
import { useEffect, useState } from "react";
import axios from "axios";

export default function GuestComponents(props) {

  const checkUser = async () => {
     await axios.get('/user/checkUser').then((res) => {
      if(res.data.isAuth){
        window.location.href = '/dashboard';
      }
    }).catch((e) => {
      window.location.href = '/dashboard';
    })
  }

  useEffect(() => {
      return () => checkUser();
  }, [ ])

    return (
      <>
        {props.comps}
      </>
    );
}
