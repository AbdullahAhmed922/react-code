import './App.css'
import { useForm } from "react-hook-form";

 
function App() {
 const { 
  register, handleSubmit,
   formState: { errors },
   } = useForm();
  const onSubmit = data => console.log(data);
  return (
    <>
      <div className='container'>
         <form action="" onSubmit={handleSubmit(onSubmit)}>
          <input {...register("username")} type="text" />
          <input {...register("password")} type="password"/>
          <input  type="submit" value = "Submit"/>
         </form>
      </div>
    </>
  )
}

export default App;
