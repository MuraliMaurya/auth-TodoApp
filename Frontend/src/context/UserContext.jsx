import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState();
  const [total, setTotal] = useState(0);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const checkUser = async () => {
      setLoading(true);
      try {
        const response = await axios.get("http://localhost:3000/api/get-me", {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(response.data.user);
      } catch (error) {
        console.log("try catch error", error.response.data);
      } finally {
        setLoading(false);
      }
    };

    const todouser = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/Todo-App", {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        // console.log('todouser',res.data.todo.length)
        setTotal(res.data.todo.length)
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    checkUser();
    todouser()
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        total,
        setTotal,
        loading,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const getData = () => {
  return useContext(UserContext);
};
