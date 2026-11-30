import useForm from '../hooks/formHooks.js';
import {useUser} from '../hooks/apiHooks.js';

const RegisterForm = () => {
  const initValues = {
    username: '',
    password: '',
    email: '',
  };

  const {postUser} = useUser();

  const doRegister = async (inputs) => {
    try {
      const registerResult = await postUser(inputs);
      console.log(registerResult);
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  const {handleInputChange, handleSubmit} = useForm(doRegister, initValues);

  return (
    <>
      <h1>Register</h1>
      <form className="flex flex-col items-center justify-center" onSubmit={handleSubmit}>
        <div className="flex w-[80%] flex-col">
          <label htmlFor="registeruser">Username</label>
          <input
            name="username"
            type="text"
            id="registeruser"
            onChange={handleInputChange}
            autoComplete="username"
            className="my-[10px] rounded-[5px] border border-[#ccc] p-[10px]"
          />
        </div>
        <div className="flex w-[80%] flex-col">
          <label htmlFor="registeremail">Email</label>
          <input
            name="email"
            type="email"
            id="registeremail"
            onChange={handleInputChange}
            autoComplete="email"
            className="my-[10px] rounded-[5px] border border-[#ccc] p-[10px]"
          />
        </div>
        <div className="flex w-[80%] flex-col">
          <label htmlFor="registerpassword">Password</label>
          <input
            name="password"
            type="password"
            id="registerpassword"
            onChange={handleInputChange}
            autoComplete="new-password"
            className="my-[10px] rounded-[5px] border border-[#ccc] p-[10px]"
          />
        </div>
        <button className="my-[10px] cursor-pointer rounded-[5px] border-0 bg-[#363636] p-[10px] text-white" type="submit">Register</button>
      </form>
    </>
  )
}

export default RegisterForm
