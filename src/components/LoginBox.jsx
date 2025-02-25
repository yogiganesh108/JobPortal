import React from "react";
import "./../assets/css/LoginBox.css";

function LoginBox({ onClose, onOpenSignUpBox }) {
  return (
    <div className="login-box">
      <div className="close-button-container">
        <button className="close-button" onClick={onClose}>
          <img
            src="/ICONS/close.png"
            style={{ width: "20px", height: "20px" }}
          ></img>
        </button>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          flexDirection: "row",
          background: "white",
          height: "40px",
          borderRadius: "10px",
          gap: "10px",
          
          marginBottom: "20px",
          borderLeft:'none',
          


        }}
      >
        <div style={{
          background: "blue",
          
          paddingRight: "10px",
          width:"50%",
          borderRadius:"30px",
        
        }}>
        <button
          style={{
            border: "none",
            background: "white",
            color: "blue",
            cursor: "noe",
            width: "50%",
            borderRadiusR: "10px",
            height: "40px",
            borderRadius:"30px",
            paddingLeft: "30px",
            paddingRight: "20px",
            
            
          }}
        >
          Login
        </button>
        <button
          style={{
            border: "none",
            background: "blue",
            color: "white",
            cursor: "pointer",
            paddingLeft: "30px",
            width: "50%",
          }}
          onClick={onOpenSignUpBox}
        >
          SignUp
        </button>
        </div>
      </div>
      <form>
        <div>
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            placeholder="Enter Username"
            id="username"
            name="username"
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            placeholder="Enter Password"
            id="password"
            name="password"
            required
          />
          <p style={{ paddingLeft: "170px", marginTop: 0 }}>forgot password?</p>
        </div>
        <button type="submit">Login</button>
      </form>
      {/* <div>
        <p>
          Don't have an account?{" "}
          <button
            style={{
              border: "none",
              background: "white",
              color: "blue",
              cursor: "pointer",
            }}
            onClick={onOpenSignUpBox}
          >
            SignUp
          </button>
        </p>
      </div> */}
    </div>
  );
}
export default LoginBox;
