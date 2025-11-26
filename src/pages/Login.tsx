export default function Login() {
  return (
    <div className="logo-wrapper">
      <div className="login-container">
        <p className="content">Enter your username and password to login</p>
        <div className="login-detail-container">
          <input type="email" />
          <input type="password" />
          <p>Forgot Password?</p>
        </div>
        <div className="login-buttons-wrapper">
          <button>Login</button>
          <hr />
          Or Login with
          <hr />
          <button>Continue with Google</button>
          <button>Continue with Facebook</button>
        </div>
      </div>
    </div>
  );
}
