import { useState } from "react";
import { ClearIcon } from "../assets/icons/Icons";
import { useLoginState } from "../store";
type SelectedType = "Login" | "Register";
export default function Page() {
    const [selectedState, setSelectedState] = useState<SelectedType>("Login");
    const { setIsLoggedIn } = useLoginState();
    return (
        <div className="main-container">
            <div className="clear-icon" onClick={() => setIsLoggedIn(false)}>
                <ClearIcon />
            </div>
            <div className="selected-state-container">
                <p
                    className={selectedState === "Login" ? "login" : "selected-state"}
                    onClick={() => setSelectedState("Login")}
                >
                    Login
                </p>
                <p
                    className={selectedState === "Register" ? "register" : "selected-state"}
                    onClick={() => setSelectedState("Register")}
                >
                    Register
                </p>
            </div>

            {/* {selectedState === "Login" ? (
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
      ) : (
        <Register />
      )} */}
            <div className="logo-wrapper">
                <div className="login-container">
                    <p className="content">Enter your username and password to login</p>
                    {selectedState == "Login" ? (
                        <div className="login-detail-container">
                            <input type="email" />
                            <input type="password" />
                            <p>Forgot Password?</p>
                        </div>
                    ) : (
                        <div className="login-detail-container">
                            <input type="text" placeholder="UserName" />
                            <input type="email" placeholder="Enter your email address" />
                            <input type="password" placeholder="Password" />
                            <input type="password" placeholder="Confirm Password" />
                            <p>Forgot Password?</p>
                        </div>
                    )}
                    <div className="login-buttons-wrapper">
                        {selectedState === "Login" ? (
                            <button>Login</button>
                        ) : (
                            <button>Register</button>
                        )}
                        <hr />
                        Or Login with
                        <hr />
                        <button>Continue with Google</button>
                        <button>Continue with Facebook</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
