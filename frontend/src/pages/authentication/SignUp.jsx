import React, { useState } from 'react'
import axios from "axios"
import { useNavigate } from 'react-router-dom'

function SignUp() {
    const [uname, setUname] = useState("")
    const [uemail, setUemail] = useState("")
    const [upassword, setUpassword] = useState("")
    var nav = useNavigate()

    async function register(event) {
        event.preventDefault()

        console.log(uname)
        console.log(uemail)
        console.log(upassword)

        var data = {
            "userName": uname,
            "userEmail": uemail,
            "userPassword": upassword
        }

        await axios.post("http://localhost:7500/api/auth/signup", data).then((res) => {
            alert(res.data.message)
            nav("/login")
        })

    }


    return (
        <>
            <h2>User Registeration</h2>
            <form onSubmit={register}>
                <input onChange={(e) => {
                    setUname(e.target.value)
                }} placeholder='Enter Name' /><br />
                <input onChange={(e) => {
                    setUemail(e.target.value)
                }} placeholder='Enter Email' /><br />
                <input
                    onChange={(e) => {
                        setUpassword(e.target.value)
                    }}
                    placeholder='Enter Password' /><br />
                <input type='submit' />
            </form>
        </>
    )
}

export default SignUp