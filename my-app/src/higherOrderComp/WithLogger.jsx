import React from "react";

const WithLogger = (WrappedComponent) => {
  return (props) => {
    return <WrappedComponent {...props} />;
  };
};

export default WithLogger;
