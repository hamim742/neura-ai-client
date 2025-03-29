import { useLoaderData } from "react-router-dom";
import PaintingCard from "../components/PaintingCard";
import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "../hooks/useAxiosPublic";

const Paintings = () => {
  const axiosPublic = useAxiosPublic();
  const { data: paintings = [] } = useQuery({
    queryKey: ["paintings"],
    queryFn: async () => {
      const res = await axiosPublic.get("/paitings");
      return res.data;
    },
  });
  console.log(paintings);
  return (
    <div className="container">
      <div className="grid md:grid-cols-3 gap-5">
        {paintings.map((painting) => (
          <PaintingCard key={painting._id} painting={painting}></PaintingCard>
        ))}
      </div>
    </div>
  );
};

export default Paintings;
