import { useRouteError } from "react-router-dom";

const Error = () => {

  const err = useRouteError();
  console.error(err);
  return (
    <div>
      <h1>Oops!</h1>
      <p>Sorry, an unexpected error has occurred.</p>
      <h3>{err.status}:{err.statusText}</h3>
    </div>
  );
};

export default Error;