import "./App.css";
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Cookies from "js-cookie";
import axios from "axios";
import { library } from "@fortawesome/fontawesome-svg-core";
import { faEye } from "@fortawesome/free-solid-svg-icons";
library.add(faEye);

import WakeScreen from "./components/WakeScreen";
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

const RETRY_DELAY = 3000;
const MAX_WAIT = 120000;

function App() {
  const url = import.meta.env.VITE_REACT_APP_BASE_URL;

  const [token, setToken] = useState(Cookies.get("token") || null);
  const [isLoading, setIsLoading] = useState(false);
  // "waiting" : l'API démarre, "ready" : elle répond, "failed" : on abandonne
  const [serverStatus, setServerStatus] = useState("waiting");
  const [attempt, setAttempt] = useState(0);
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

  // Attend le réveil de l'API, en réessayant tant qu'elle est injoignable
  useEffect(() => {
    const controller = new AbortController();
    const deadline = Date.now() + MAX_WAIT;
    let timer;

    const wakeServer = async () => {
      try {
        await axios.get(`${url}/`, {
          signal: controller.signal,
          timeout: deadline - Date.now(),
        });
        setServerStatus("ready");
      } catch (error) {
        if (controller.signal.aborted) return;
        if (Date.now() + RETRY_DELAY < deadline) {
          timer = setTimeout(wakeServer, RETRY_DELAY);
        } else {
          setServerStatus("failed");
        }
      }
    };
    wakeServer();

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [url, attempt]);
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

  return serverStatus !== "ready" ? (
    <WakeScreen
      failed={serverStatus === "failed"}
      onRetry={() => {
        setServerStatus("waiting");
        setAttempt((previous) => previous + 1);
      }}
    />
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
                setUser={setUser}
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
              <LimitedAccess
                setUser={setUser}
                setUserData={setUserData}
                isLoading={isLoading}
                token={token}
                url={url}
              />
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
            element={
              <Collection
                setUser={setUser}
                setUserData={setUserData}
                token={token}
                userType={userType}
                url={url}
              />
            }
          />
        </Routes>
      ) : (
        <Routes>
          <Route
            path="/limited"
            element={
              <LimitedAccess
                setUser={setUser}
                setUserData={setUserData}
                isLoading={isLoading}
                token={token}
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
            element={
              <Collection
                setUser={setUser}
                setUserData={setUserData}
                token={token}
                userType={userType}
                url={url}
              />
            }
          />
        </Routes>
      )}
      <Footer isLoading={isLoading} token={token} />
    </Router>
  );
}
export default App;
