import useForm from '../hooks/formHooks.js';
import {useUserContext} from '../hooks/contextHooks';



const LoginForm = () => {
  const initValues = {
    username: '',
    password: '',
  };

  const {handleLogin} = useUserContext();

  const doLogin = async (inputs) => {
    try {
      await handleLogin(inputs);
    } catch (error) {
      console.error('Login failed:', error);
      alert(error.message);
    }
  };

  const {inputs, handleInputChange, handleSubmit} = useForm(doLogin, initValues);

  console.log(inputs);

  return (
    <>
      <h1>Login</h1>
      <form className="flex flex-col items-center justify-center" onSubmit={handleSubmit}>
          <div className="flex w-[80%] flex-col">
              <label htmlFor="loginuser">Username</label>
              <input
                  name="username"
                  type="text"
                  id="loginuser"
                  onChange={handleInputChange}
                  autoComplete="username"
                  className="my-[10px] rounded-[5px] border border-[#ccc] p-[10px]"
              />
          </div>
          <div className="flex w-[80%] flex-col">
              <label htmlFor="loginpassword">Password</label>
              <input
                  name="password"
                  type="password"
                  id="loginpassword"
                  onChange={handleInputChange}
                  autoComplete="current-password"
                  className="my-[10px] rounded-[5px] border border-[#ccc] p-[10px]"
              />
          </div>
          <button className="my-[10px] cursor-pointer rounded-[5px] border-0 bg-[#363636] p-[10px] text-white" type="submit">Login</button>
      </form>
    </>
  )
}

export default LoginForm
