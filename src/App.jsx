import { useState } from "react";

//import './App.css'
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import MainPage from "./components/MainPage";
import LoginBox from "./components/LoginBox";
import SignUpBox from "./components/SignUpBox";

function App() {
  const [isLoginBoxVisible, setIsLoginBoxVisible] = useState(false);
  const [isSignUpBoxVisible, setIsSignUpBoxVisible] = useState(false);
  const isBoxVisible = isLoginBoxVisible || isSignUpBoxVisible;

  const handleOpenLoginBox = () => {
    setIsLoginBoxVisible(true);
    setIsSignUpBoxVisible(false); // Ensure signup box is closed
  };

  const handleCloseLoginBox = () => {
    setIsLoginBoxVisible(false);
  };

  const handleOpenSignUpBox = () => {
    setIsSignUpBoxVisible(true);
    setIsLoginBoxVisible(false); // Ensure login box is closed
  };

  const handleCloseSignUpBox = () => {
    setIsSignUpBoxVisible(false);
  };
  // userRegistration(){
  //   let fullName=document.getElementById("name");
  //   let 
  // }

  return (
    <>
      <Router>
        <div className={isBoxVisible ? "blur-background" : ""}>
          <Routes>
            <Route
              path="/"
              element={<MainPage onOpenLoginBox={handleOpenLoginBox} />}
            />
          </Routes>
        </div>
      </Router>
      {isLoginBoxVisible && (
        <LoginBox
          onClose={handleCloseLoginBox}
          onOpenSignUpBox={handleOpenSignUpBox}
        />
      )}
      {isSignUpBoxVisible && <SignUpBox onClose={handleCloseSignUpBox} onOpenLoginBox={handleOpenLoginBox}/>}
      {isBoxVisible && <div className="overlay"></div>}
    </>
  );
}

export default App;
