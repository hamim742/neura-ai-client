import React from "react";
import { Link } from "react-router-dom";

const PaintingCard = ({ painting }) => {
  return (
    <div className="relative hover:mt-2 transition-all duration-200 rounded-lg ">
      <img src={painting?.url} alt="" className="rounded-lg" />
      <div className="detail absolute transition-all duration-200 inset-0 w-full h-full hover:opacity-80  bg-stone-600 opacity-5 flex flex-col gap-3 justify-center items-center rounded-lg">
        <p className="text-2xl text-center text-white px-1">
          {painting?.title}
        </p>
        <Link
          to={`/paintings/${painting?._id}`}
          className="hover:bg-orange-500 bg-white px-5 py-2 rounded-lg hover:text-white "
        >
          Details
        </Link>
      </div>
    </div>
  );
};

export default PaintingCard;
