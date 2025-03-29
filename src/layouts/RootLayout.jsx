import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import useAuth from "../hooks/useAuth";

const RootLayout = () => {
  const { user } = useAuth();
  return (
    <div>
      {/* {user && (
        <p className="text-center text-white bg-black py-2 bg-opacity-90">
          Welcome Mr. {user?.displayName} ❤️‍🔥❤️‍🔥. Now You Can Generate Paintings
          🎨🎨
        </p>
      )} */}
      <Header></Header>
      <main className="overflow-x-clip mt-20">
        <Outlet></Outlet>
      </main>
    </div>
  );
};

export default RootLayout;
