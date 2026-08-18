import React from "react";
import { useState } from "react";
import { Pencil, Trash2, SquarePen } from "lucide-react";
import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getData } from "../context/UserContext";

const AddTask = () => {
  const {user,setTotal } = getData();
  console.log("login", user);

  const navigate = useNavigate();

  const [task, setTask] = useState(true);
  const [todo, setTodo] = useState([]);

  const [title, setTitle] = useState("");
  const token = localStorage.getItem("token");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState();

  const completeTodolist = todo.filter((item) => item.complete).length;
  const ReminigTodo = todo.filter((item) => !item.complete).length;
  setTotal(todo.length);
  const getTodo = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/Todo-App", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("GET DATA:", res.data.todo);

      setTodo(res.data.todo);
    } catch (error) {
      console.log("Get data error", error);
    }
    setTitle("");
  };

  useEffect(() => {
    getTodo();
  }, []);

  const handelAdd = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3000/api/AddTodo",
        { title },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      await getTodo();
    } catch (error) {
      console.log("Add task error", error);
    }
  };

  const comoleteTodo = async (id) => {
    try {
      const res = await axios.patch(
        `http://localhost:3000/api/completeTodo/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      console.log(res.data.message);
      await getTodo();
    } catch (error) {
      console.log("complete error ", error.response.data);
    }
  };

  const deleteTodo = async (id) => {
    try {
      const res = await axios.delete(
        `http://localhost:3000/api/TodoDelete/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      
      await getTodo();
    } catch (error) {
      console.log("delete error", error);
    }
  };

  const EditTodo = async () => {
    try {
      const res = await axios.put(
        `http://localhost:3000/api/EditTodo/${editId}`,
        { title: editTitle },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

     
      setEditId(null);
      setEditTitle("");
      await getTodo();
    } catch (error) {}
  };

  const Home = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-100 overflow-y-auto">
      {/* Navbar */}
      <nav className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6 shadow-sm">
        {/* Logo */}
        <div>
          <h1 className="text-xl font-bold text-slate-800">Todo App</h1>
        </div>

        {/* Stats */}
        <div className="hidden items-center gap-8 sm:flex">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Total
            </p>
            <p className="text-lg font-bold text-slate-800">{todo.length}</p>
          </div>

          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Complete
            </p>
            <p className="text-lg font-bold text-green-600">
              {completeTodolist}
            </p>
          </div>

          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Remain
            </p>
            <p className="text-lg font-bold text-orange-500">{ReminigTodo}</p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={Home}
          type="button"
          className="rounded-lg px-4 py-2 text-sm font-semibold text-red-500 transition hover:bg-red-50 hover:text-red-600"
        >
          Home
        </button>
      </nav>

      {/* Main */}
      <main className="mx-auto w-full max-w-3xl px-4 py-10">
        {/* Heading */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-slate-800">
            Manage Your Tasks
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Add, complete and manage your daily tasks.
          </p>
        </div>

        {/* Add Task Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row">
            {/* Input */}
            <input
              value={editId ? editTitle : title}
              onChange={(e) =>
                editId ? setEditTitle(e.target.value) : setTitle(e.target.value)
              }
              type="text"
              placeholder={
                editId ? "Edit your Task.... " : "What needs to be done?"
              }
              className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />

            {/* Add Button */}
            {editId ? (
              <>
                <button
                  onClick={EditTodo}
                  type="button"
                  className="rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-95"
                >
                  Save
                </button>
              </>
            ) : (
              <button
                onClick={handelAdd}
                type="button"
                className="rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-95"
              >
                + Add Task
              </button>
            )}
          </div>
        </div>

        {/* Todo List */}
        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800">Your Tasks</h3>

            <span className="text-sm text-slate-500">{todo.length} tasks</span>
          </div>

          {/* Empty State */}
          {user ? (
            <>
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
                {task ? (
                  <>
                    <div className="max-h-[500px] overflow-y-auto space-y-3 pr-2">
                      {todo.map((item) => (
                        <div
                          key={item._id}
                          className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                        >
                          <input
                            type="checkbox"
                            checked={item.complete}
                            onChange={() => comoleteTodo(item._id)}
                            className="h-5 w-5 cursor-pointer accent-blue-600"
                            readOnly
                          />

                          <span
                            className={`flex-1 min-w-0 break-words ${
                              item.complete
                                ? "text-green-600 line-through"
                                : "text-slate-700"
                            }`}
                          >
                            {item.title}
                          </span>

                          <button
                            onClick={() => {
                              setEditId(item._id);
                              setEditTitle(item.title);
                            }}
                            className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                          >
                            <SquarePen size={23} />
                          </button>

                          <button
                            className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                            onClick={() => deleteTodo(item._id)}
                          >
                            <Trash2 />
                          </button>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-2xl">
                      ✓
                    </div>

                    <h4 className="font-semibold text-slate-700">
                      No tasks yet
                    </h4>

                    <p className="mt-1 text-sm text-slate-400">
                      Add your first task above.
                    </p>
                  </>
                )}
              </div>
            </>
          ) : (
            <div>
              <div className="mx-auto mb-3 flex h-12 items-center justify-center rounded-full bg-slate-100 text-2xl">
                <a href="/">
                  <h1 className="bg-red-500 px-4 py3 rounded-b-xl">
                    You are Not Login
                  </h1>
                </a>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AddTask;
