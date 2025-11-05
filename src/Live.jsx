import { useState } from "react";
import "./Live.css";


function App() {
    const[formData,setFormData]=useState({
        name:"",
        email:"",
        password:"",
        role:"",
    });

    const[submitteddata,setsubmitteddata]=useState([]);

     function handleChange(e){
    const name = e.target.name;
    const value = e.target.value;
    setFormData((prev)=>({ // updating value based on previous value...
        ...prev,           // copying previous values dont lose them...
        [name]:value,
    }));

     }

        function handleSubmit(e){
        e.preventDefault();   // to prevent default behaviour of form submission,it stops / prevents page refresh...

        setsubmitteddata((prev)=>[...prev,formData]);   // adding an whole form data in the screen after submission...

        alert("Form Submitted!"); // alerting form submission...

        setFormData({     // clearing form after submission...
            name:"",
            email:"",
            password:"",
            role:"",
         })

      }

  return (
    <>
     

      <form className="form" onSubmit={handleSubmit} style={{  padding :"40px",borderRadius:"25px" ,boxShadow: "0 0 10px rgba(0, 0, 0, 0.4)"  }} >
                    <h1>Register Form </h1> 
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <select name="role"
         value={formData.role}
          onChange={handleChange}
          required
          >
          <option value="">Select role</option>
          <option value="Admin">Admin</option>
          <option value="User">User</option>
          <option value="Guest">Guest</option>
        </select>

        <button className="kumar" type="submit">
          Submit
        </button>
      </form>

      <div className="output">
       
        <h2 className="lolo">Submitted Data :</h2>
        {submitteddata.length === 0 ? (<p>No data submitted yet.</p>) : 
        ( <div className="formdata">
            
           {submitteddata.map((data, index) => {
              
              let roleColor = "";
              if (data.role === "Admin") roleColor = "red";
              else if (data.role === "User") roleColor = "green";
              else if (data.role === "Guest") roleColor = "blue";
              return (
              <ul key={index}   style={{ listStyle: "none", padding: "25px" ,borderRadius:"25px", boxShadow: "0 0 10px rgba(0, 0, 0, 0.2)"  }} >
      <l1 className="zero" > Form : {index+1}</l1>              
     <li className="one">  {data.name}  </li>  
      <li className="two">  {data.email}  </li>  
     <li  className="three">  {data.password}  </li>  
     <li  className="four"  > <button className="role" style={{ backgroundColor: roleColor  }}> {data.role} </button> </li>  
       <hr/>
        </ul>
            );
})}
            </div>
            
        )}
      </div>
    </>
  );
}

export default App;
