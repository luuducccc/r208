import "./App.css";
import ProductList from "./components/useFetch/ProductList";
import UserForm from "./components/useLocalStorage/UserForm";
import SearchProducts from "./components/useDebounce/SearchProducts";
import TodoList from "./components/useReducer/TodoList";
import FancyInput from "./components/forwardRef/FancyInput";

function App() {
  return (
    <div className="container">
      <h1 className="main-title"> React Hooks </h1>

      <div className="exercise-card">
        <h2>Custom Hook `</h2>

        <ProductList />
      </div>

      <div className="exercise-card">
        <h2> Custom Hook </h2>

        <UserForm />
      </div>

      <div className="exercise-card">
        <h2> Custom Hook `useDebounce`</h2>

        <SearchProducts />
      </div>

      <div className="exercise-card">
        <h2> State `useReducer`</h2>

        <TodoList />
      </div>

      <div className="exercise-card">
        <h2> DOM `useRef` `forwardRef`</h2>

        <FancyInput />
      </div>
    </div>
  );
}

export default App;
