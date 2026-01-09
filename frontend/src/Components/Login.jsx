import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){
    const[login,setLogin]=useState({
        username:'',
        password:'',
    });
    const navigate=useNavigate()

    const handleChange=(e)=>{
        const{name,value}=e.target;
        setLogin({...login,[name]:value})
    }
    const handleSubmit=e=>{
        e.preventDefault();
        if(login.username ==="ajay"&& login.password ==="manu"){
            navigate('/home')
        }
        else{
            alert("Invalid username and password")
        }
    }
    return(
        <div>
            <form onSubmit={handleSubmit}>
                <label>Username :</label>
                <input name="username" value={login.username} onChange={handleChange}/>
                <label>Password :</label>
                <input name="password" value={login.password} onChange={handleChange}/>
                <button type="submit">Submit</button>
            </form>s
        </div>
    )

}
export default Login;