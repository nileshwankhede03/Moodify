import '../style/form.scss';
import { NavLink } from 'react-router-dom';

const Register = () => {
  return (
    <main>
      <div className="form-container">
        <h1>Register</h1>
        <form>
          {/* Username */}
          <div className="input-group">
            <input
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
