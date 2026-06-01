import { useState } from "react";
import Home from "./screens/Home";
import Trail from "./screens/Trail";
import Friday from "./screens/Friday";

export default function App() {
  const [screen, setScreen] = useState("home");

  const navigate = (to) => setScreen(to);

  return (
    <div style={{ maxWidth: 420, margin: "0 auto", position: "relative" }}>
      {screen === "home"   && <Home   navigate={navigate} />}
      {screen === "trail"  && <Trail  navigate={navigate} />}
      {screen === "friday" && <Friday navigate={navigate} />}
    </div>
  );
}
