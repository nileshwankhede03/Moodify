import '../style/form.scss';
import { Link, NavLink } from 'react-router-dom';

const Login = () => {
  return (
    <main>
      <div className="form-container">
        <h1>Login</h1>
        <form>
          {/* Username or Email */}
          <div className="input-group">
            <input
              type="text"
              name="emailOrUsername"
              id="emailOrUsername"
              placeholder=" "
              required
            />
            <label htmlFor="emailOrUsername">Email or Username</label>
          </div>

          {/* Password */}
          <div className="input-group">
            <input
              type="password"
              name="password"
              id="password"
              placeholder=" "
              required
            />
            <label htmlFor="password">Password</label>
          </div>

          <button className="button primary-button">Login</button>
        </form>
        <p>
          Don't have an account? <NavLink to="/register">Register</NavLink>
        </p>
      </div>
    </main>
  );
};

export default Login;
