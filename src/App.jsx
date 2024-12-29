import "./App.css";
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Cookies from "js-cookie";
import axios from "axios";
import { library } from "@fortawesome/fontawesome-svg-core";
import { faEye } from "@fortawesome/free-solid-svg-icons";
library.add(faEye);

import Header from "./components/Header";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Create from "./pages/Create";
import Update from "./pages/Update";
import Collection from "./pages/Collection";
import LimitedAccess from "./pages/LimitedAccess";
// import DeleteUserAndHisCollections from "./pages/UserDelete";
import GetAllUsers from "./pages/Users";
import UserDeleteSelf from "./pages/UserDeleteSelf";
import Footer from "./components/Footer";
import Help from "./pages/Help";

function App() {
  const url = import.meta.env.VITE_REACT_APP_BASE_URL;

  const [token, setToken] = useState(Cookies.get("token") || null);
  const [isLoading, setIsLoading] = useState(false);
  const [userType, setUserType] = useState(
    localStorage.getItem("userType") || ""
  );

  const setUser = (token) => {
    if (token) {
      setToken(token);
      Cookies.set("token", token);
    } else {
      setToken(null);
      Cookies.remove("token");
    }
  };
  const setUserData = (userType) => {
    if (userType) {
      setUserType(userType);
      localStorage.setItem("userType", userType);
    } else {
      setUserType("");
      localStorage.removeItem("userType");
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(`${url}/`);
        console.log(response.data);
      } catch (error) {
        console.log("SetUser - catch >>", error);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [url]);
  // console.log(token);

  useEffect(() => {
    try {
      const loggedInUser = localStorage.getItem("userType");
      // console.log(loggedInUser);
      setUserType(loggedInUser);
    } catch (error) {
      console.log("SetUserData - catch >", error);
    }
  }, []);
  // console.log(userType);

  return isLoading ? (
    <main>
      <p>Loading...</p>
    </main>
  ) : (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <Header
        token={token}
        setUser={setUser}
        setUserData={setUserData}
        userType={userType}
      />

      {userType === "Admin" || !userType ? (
        <Routes>
          <Route
            path="/"
            element={
              <Home
                isLoading={isLoading}
                token={token}
                setUserData={setUserData}
                url={url}
              />
            }
          />
          <Route
            path="/help"
            element={
              <Help
                isLoading={isLoading}
                token={token}
                setUserData={setUserData}
                url={url}
              />
            }
          />
          <Route
            path="/limited"
            element={
              <LimitedAccess isLoading={isLoading} token={token} url={url} />
            }
          />
          <Route
            path="/users"
            element={
              <GetAllUsers
                isLoading={isLoading}
                token={token}
                setUserData={setUserData}
                userType={userType}
                setUser={setUser}
                url={url}
              />
            }
          />
          <Route
            path="/user/:id"
            element={
              <UserDeleteSelf
                isLoading={isLoading}
                token={token}
                setUserData={setUserData}
                userType={userType}
                setUser={setUser}
                url={url}
              />
            }
          />
          <Route
            path="/signup"
            element={
              <Signup
                setUser={setUser}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
                setUserData={setUserData}
                userType={userType}
                setUserType={setUserType}
                url={url}
              />
            }
          />
          <Route
            path="/login"
            element={
              <Login
                setUser={setUser}
                setUserData={setUserData}
                userType={userType}
                setUsertype={setUserType}
                url={url}
              />
            }
          />
          <Route
            path="/excess/create"
            element={<Create token={token} userType={userType} url={url} />}
          />
          <Route
            path="/excess/update/:id"
            element={<Update token={token} userType={userType} url={url} />}
          />
          <Route
            path="/collection/:id"
            element={<Collection token={token} userType={userType} url={url} />}
          />
        </Routes>
      ) : (
        <Routes>
          <Route
            path="/limited"
            element={
              <LimitedAccess isLoading={isLoading} token={token} url={url} />
            }
          />
          <Route
            path="/help"
            element={
              <Help
                isLoading={isLoading}
                token={token}
                setUserData={setUserData}
                url={url}
              />
            }
          />
          <Route
            path="/user/:id"
            element={
              <UserDeleteSelf
                isLoading={isLoading}
                token={token}
                setUserData={setUserData}
                userType={userType}
                setUser={setUser}
                url={url}
              />
            }
          />
          <Route
            path="/signup"
            element={
              <Signup
                setUser={setUser}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
                setUserData={setUserData}
                userType={userType}
                setUserType={setUserType}
                url={url}
              />
            }
          />
          <Route
            path="/login"
            element={
              <Login
                setUser={setUser}
                setUserData={setUserData}
                userType={userType}
                setUsertype={setUserType}
                url={url}
              />
            }
          />
          <Route
            path="/excess/create"
            element={<Create token={token} userType={userType} url={url} />}
          />
          <Route
            path="/excess/update/:id"
            element={<Update token={token} userType={userType} url={url} />}
          />
          <Route
            path="/collection/:id"
            element={<Collection token={token} userType={userType} url={url} />}
          />
        </Routes>
      )}
      <Footer isLoading={isLoading} token={token} />
    </Router>
  );
}
export default App;
