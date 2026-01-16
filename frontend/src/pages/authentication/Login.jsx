import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from "react-router-dom"

function Login() {

  const [uemail, setUemail] = useState("")
  const [upassword, setUpassword] = useState("")

  var nav = useNavigate()


  async function login(event) {
    event.preventDefault()
    console.log(uemail)
    console.log(upassword)

    var data = {
      "userEmail": uemail,
      "userPassword": upassword
    }

    await axios.post("http://localhost:7500/api/auth/login", data).then((res) => {
      alert(res.data.message)

      localStorage.setItem("token", res.data.token)
      nav("/home")

    })
  }

  return (
    <>
      <h2>User Login</h2>
      <form onSubmit={login}>

        <input onChange={(e) => {
          setUemail(e.target.value)
        }} placeholder='Enter Email' /><br />
        <input
          onChange={(e) => {
            setUpassword(e.target.value)
          }}
          placeholder='Enter Password' /><br />
        <input type='submit' />
      </form></>
  )
}

export default Login