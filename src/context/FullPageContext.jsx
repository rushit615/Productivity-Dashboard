import React from "react";
import { createContext } from "react";
import { useState } from "react";

export const FPcontext = createContext(null);

const FullPageContext = (props) => {
  const [isFpActive, setisFpActive] = useState(false);
  
  return (
    <FPcontext.Provider value={{ setisFpActive, isFpActive }}>
      {props.children}
    </FPcontext.Provider>
  );
};

export default FullPageContext;
