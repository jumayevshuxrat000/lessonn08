
export const initialState = {
  todos: [],
  query: "",
  active: false,
  currentId: 0,
};

export const todoReducer = (state, action) => {
  switch (action.type) {
    case "LOAD":
      return { ...state, todos: action.payload };

    case "ADD":
      return { ...state, todos: [action.payload, ...state.todos] };

    case "EDIT":
      return {
        ...state,
        todos: state.todos.map((item) =>
          item.id === action.payload.id ? { ...item, ...action.payload.data } : item
        ),
        active: false,
        currentId: 0,
      };

    case "DELETE":
      return {
        ...state,
        todos: state.todos.filter((item) => item.id !== action.payload),
      };

    case "TOGGLE":
      return {
        ...state,
        todos: state.todos.map((item) =>
          item.id === action.payload.id ? { ...item, ...action.payload.data } : item
        ),
      };

    case "SET_QUERY":
      return { ...state, query: action.payload };

    case "SET_ACTIVE":
      return {
        ...state,
        active: true,
        currentId: action.payload.id,
      };

    default:
      return state;
  }
};
