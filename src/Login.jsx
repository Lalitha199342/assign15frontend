
import { useState,useContext,useEffect } from 'react';

import axios from 'axios'
import { StoreContext } from './StoreContext.jsx';


const Login = () => {
    const [currState, setCurrstate] = useState('Sign Up');
    const {url,setToken,token}=useContext(StoreContext);

   

    // register -  name,email,password
    // login- email,password

    const [data, setData] = useState({
        name: "",
        email: "",
        password: ""
    })

    const onChangeHandler = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        setData(data => ({ ...data, [name]: value }))
    }

        //   currState=="login"  => logincontroller => url/u/login
        //currState=="sign up" => registercontroller => url/u/registeruser


       async function onLogin(e){
      e.preventDefault();
      console.log('form submited');
              let newurl=url;
              
        if(currState==="Login"){
            // localhost:3000/u/login
            // newurl=newurl+"/u/login"
            newurl+="/u/login"
        }
        else{
            newurl+="/user/registeruser"
        }
        
        const resp=await axios.post(newurl,data);
        console.log(resp)
        if(resp.data.success){
            //means we got login successfull so we will get one token
            //we use a state variable to store token and lets create that varible inside storeContext.jsx
            setToken(resp.data.token);
            console.log("success");
            console.log(resp.data.token);
            localStorage.setItem("token",resp.data.token);
            // setShowlogin(false);
            //  navigate('/');

        }
        else{
            alert(resp.data.message)
        }

       }


    useEffect(()=>{
      console.log(data);
    },[data])


    return (
        <div>
            <form onSubmit={onLogin}>
                {currState === "Login" ? <h2>Login Form</h2> : <h2>Signup Form</h2>}

                {currState === "Login" ? <></> : <input type="text" placeholder='Your name' name='name' value={data.name} onChange={onChangeHandler} required />}

                <br /> <br />
                <input type="email" name="email" id="email" placeholder='Your Email' value={data.email} onChange={onChangeHandler} required />
                <br /><br />
                <input type="password" name="password" id="password" placeholder='password' value={data.password} onChange={onChangeHandler} required />
                <br /> <br />

                <button type='submit'>{currState==='Sign Up' ? "Create Account" :"Login"}</button>


                <div className="login-popup-condition">
                    <input type="checkbox" required />
                    <p>By continuing, i agree to the terms of use & privacy policy</p>
                </div>

{currState==="Login" ? <p>Create Account <span onClick={()=>setCurrstate('Sign Up')}>Click Here</span></p> : <span>Already have an account<p onClick={()=>setCurrstate('Login')}>Login Here</p></span>}


            </form>
        </div>
    )
}

export default Login