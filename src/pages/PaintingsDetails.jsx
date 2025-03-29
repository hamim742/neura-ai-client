import { useQuery } from "@tanstack/react-query";
import { useLoaderData, useParams } from "react-router-dom";
import useAxiosPublic from "../hooks/useAxiosPublic";

const PaintingDetails = () => {
    const { id } = useParams();
    const axiosPublic = useAxiosPublic();
  const { data: data = [] } = useQuery({
    queryKey: [id],
    queryFn: async () => {
      const res = await axiosPublic.get(`/paitings/${id}`);
      return res.data;
    },
  });
  console.log(data, id);
  return (
    <div className="container">
      <div className="grid md:grid-cols-2 gap">
        <div>
          <img src={data?.url} alt="" className="w-full" />
        </div>
        <div className="space-y-5">
          <h2 className="text-2xl">{data?.title}</h2>
          <p>{data?.detail}</p>
        </div>
      </div>
    </div>
  );
};

export default PaintingDetails;
