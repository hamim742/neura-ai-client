import loadingpage from "../assets/loadingpage.json";
import Lottie from "lottie-react";

const Loading = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Lottie animationData={loadingpage} loop={true} />
    </div>
  );
};

export default Loading;
