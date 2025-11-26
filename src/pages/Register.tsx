export default function Register() {
  return (
    <div className="register-wrapper">
      <div className="register-container">
        <p className="content">Enter your username and password to register</p>
        <div className="register-detail-container">
          <input type="text" placeholder="Username" />
          <input type="email" placeholder="Enter your email address" />
          <input type="password" placeholder="Password" />
          <input type="password" placeholder="Confirm Password" />
        </div>
      </div>
    </div>
  );
}
