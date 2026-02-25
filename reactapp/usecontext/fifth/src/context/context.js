import {createContext} from "react";

// Export a context object. The provider will receive an object {count, setCount}.
export const counterContext = createContext(null)
