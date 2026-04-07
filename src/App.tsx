import { useEffect } from "react";
import { GuestRouter } from "./router/guest";
import { UserRouter } from "./router/user";
import { request } from "./utils/request";

export function App() {
  const isLoading = false;
  const isAuthed = true;

  useEffect(() => {
    console.log("requesting...");

    const mate = async () => {
      const thing = await request("/something");
      console.log(thing);
    };

    mate();
  }, []);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthed) {
    return <GuestRouter />;
  }

  return <UserRouter />;
}
