import {createContext, useContext} from "react";

export const PesananContext = createContext(null);
export const usePesanan = () => useContext(PesananContext);
