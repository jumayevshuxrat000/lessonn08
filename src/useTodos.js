
import { useEffect, useReducer, useRef } from "react";
import { todoReducer, initialState } from "./todoReducer";

const LOCAL_KEY = "my_todos_v1";

export const useTodos = () => {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const namRef = useRef();
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(LOCAL_KEY)) || [];
    dispatch({ type: "LOAD", payload: saved });
  }, []);
  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(state.todos));
  }, [state.todos]);

  const submit = (e) => {
    e.preventDefault();
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const text = (namRef.current.value || "").trim();
    if (!text) return;

    if (!state.active) {
      const newItem = {
        id: Date.now(),
        name: text,
        createdTime: timeStr,
        editedTime: null,
        done: false,
      };
      dispatch({ type: "ADD", payload: newItem });
    } else {
      dispatch({
        type: "EDIT",
        payload: {
          id: state.currentId,
          data: { name: text, editedTime: timeStr },
        },
      });
    }

    namRef.current.value = "";
  };

  const deleteTodo = (id) => {
    dispatch({ type: "DELETE", payload: id });
  };

  const toggleTodo = (id, done) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    dispatch({
      type: "TOGGLE",
      payload: { id, data: { done: !done, editedTime: timeStr } },
    });
  };

  const editTodo = ({ id, name }) => {
    namRef.current.value = name;
    dispatch({ type: "SET_ACTIVE", payload: { id } });
  };

  const setQuery = (q) => {
    dispatch({ type: "SET_QUERY", payload: q });
  };

  const total = state.todos.length;
  const doneCount = state.todos.filter((i) => i.done).length;
  const percent = total === 0 ? 0 : Math.round((doneCount / total) * 100);

  const filtered = state.todos.filter((item) =>
    item.name.toLowerCase().includes(state.query.toLowerCase())
  );

  return {
    namRef,
    todos: filtered,
    query: state.query,
    active: state.active,
    submit,
    deleteTodo,
    toggleTodo,
    editTodo,
    setQuery,
    total,
    doneCount,
    percent,
  };
};
