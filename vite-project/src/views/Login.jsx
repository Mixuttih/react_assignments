import {useState} from 'react';
import LoginForm from '../components/LoginForm'
import RegisterForm from '../components/RegisterForm'

const Login = () => {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <>
       {showLogin ? <LoginForm/> : <RegisterForm/>}
       <button className="my-[10px] cursor-pointer rounded-[5px] border-0 bg-[#363636] p-[10px] text-white" type="button" onClick={() => setShowLogin(!showLogin)}>
         {showLogin ? 'Register' : 'Login'}
       </button>
     </>
  )
}

export default Login
