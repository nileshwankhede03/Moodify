import { useState } from 'react';
import '../style/form.scss';
import { NavLink } from 'react-router-dom';

const Register = () => {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  return (
    <main>
      <div className="form-container">
        <h1>Register</h1>
        <form>
          {/* Username */}
          <div className="input-group">
            <input
              onChange={(e)=>{setUsername(e.target.value)}}
              value={username}
              type="text"
              name="username"
              id="username"
              placeholder=" "
              required
            />
            <label htmlFor="username">Username</label>
          </div>

          {/* Email */}
          <div className="input-group">
            <input
              onChange={(e)=>{setEmail(e.target.value)}}
              value={email}
              type="email"
              name="email"
              id="email"
              placeholder=" "
              required
            />
            <label htmlFor="email">Email</label>
          </div>

          {/* Password */}
          <div className="input-group">
            <input
              onChange={(e)=>{setPassword(e.target.value)}}
              value={password}
              type="password"
              name="password"
              id="password"
              placeholder=" "
              required
            />
            <label htmlFor="password">Password</label>
          </div>

          <button className="button primary-button">Register</button>
        </form>
        <p>
          already have an account? <NavLink to="/login">Login</NavLink>
        </p>
      </div>
    </main>
  );
};

export default Register;
