import React from "react";

function Button({ title }) {
  return (
    <button className="btn btn-primary">
      {title}
    </button>
  );
}

export default Button;