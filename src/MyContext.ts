import { createContext } from "react";
import type { MyContextObject } from "./types/types";

const MyContext = createContext<MyContextObject | undefined>(undefined);

export default MyContext;