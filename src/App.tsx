import { GuestRouter } from "./router/guest";
import { UserRouter } from "./router/user";

export function App() {
  const isLoading = true;
  const isAuthed = false;

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthed) {
    return <GuestRouter />;
  }

  return <UserRouter />;
}
