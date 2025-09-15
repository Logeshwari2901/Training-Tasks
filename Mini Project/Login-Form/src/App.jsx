import { useState } from 'react'
function App(){
  const[username, setUsername]=useState('');
  const [password, setPassword]=useState('');
  const handleUsernameChange=(e)=>{
    setUsername(e.target.value)
  };
  const handlePasswordChange=(e)=>{
    setPassword(e.target.value);
  };

  const handleSubmit =(e)=>{
    e.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="login-container">
      <div className="loginbox">
        <label For="username">Username:</label>
        <input type="text" id="username" value={username}
        onChange={handleUsernameChange}>
        
        </input>
      </div>
      <div>
        <label For="password">Password:</label>
        <input type="password" id="password" value={password}
        onChange={handlePasswordChange}>

        </input>
      </div>
      <button type="submit">Login</button>
      </div>
    </form>
   
  );
}


export default App
