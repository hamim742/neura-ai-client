import { useContext, useState } from "react";
import Title from "../components/Title";
import Loading from "./Loading";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import useAxiosPublic from "../hooks/useAxiosPublic";
import useAuth from "../hooks/useAuth";

const Generate = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const painting_types = [
    "Oil Painting",
    "Watercolor Painting",
    "Acrylic Painting",
    "Pastel Painting",
    "Gouache Painting",
    "Encaustic Painting",
    "Fresco Painting",
    "Impasto Painting",
    "Miniature Painting",
    "Abstract Painting",
    "Realistic/Representational Painting",
  ];
  const painting_categories = [
    "Colorful ",
    "Black and White ",
    "Monochromatic ",
    "Landscape ",
    "Portrait ",
    "Still Life ",
    "Abstract ",
    "Impressionistic ",
    "Surrealistic ",
    "Realistic ",
  ];
  const [img, setImg] = useState([]);
  const [activeCat, setActiveCat] = useState("");
  const [activeType, setActiveType] = useState("");
  const [loading, setLoading] = useState(false);
  const axiosPublic = useAxiosPublic();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (activeCat.length === 0) {
      setLoading(false);
      return Swal.fire({
        title: "Please select a category",
        icon: "warning",
        draggable: true,
      });
    }
    if (activeType.length === 0) {
      setLoading(false);
      return Swal.fire({
        title: "Please select a type",
        icon: "warning",
        draggable: true,
      });
    }
    if (
      e.target.prompt.value.length < 10 ||
      e.target.prompt.value.length > 30
    ) {
      setLoading(false);
      return Swal.fire({
        title: "Please enter a  prompt 10-30 characters long",
        icon: "warning",
        draggable: true,
      });
    }
    try {
      const { data } = await axiosPublic.post(
        `/paitings/generate?email=${user?.email}`,
        {
          prompt: e.target.prompt.value,
          category: activeCat,
          type: activeType,
        }
      );

      if (data.acknowledged) {
        console.log(data);
        Swal.fire({
          title: "Painting Generated!",
          icon: "success",
          draggable: true,
        });
        navigate(`/paintings/${data.insertedId}`);
        setLoading(false);
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        title: "Failed !",
        icon: "error",
        draggable: true,
      });
      setLoading(false);
    }
  };
  if (loading) return <Loading></Loading>;
  return (
    <div className="container">
      <Title>Generate Paintings</Title>

      <form
        onSubmit={handleSubmit}
        className="flex flex-wrap mt-10 justify-center gap-2"
      >
        <input
          type="text"
          name="prompt"
          placeholder="what kind of painting do you need"
          className="input input-bordered w-10/12 "
        />
        <button className="btn btn-primary ">Generate</button>
      </form>
      <div className="grid grid-cols-3 gap-5  pt-10">
        {img.map((img, i) => (
          <img key={i} src={img} alt="" />
        ))}
      </div>
      <div className="grid md:grid-cols-2 pt-10">
        <div className="">
          <h2 className="text-xl font-bold">Choose A Category</h2>
          <div className="space-x-5 space-y-3">
            {painting_categories.map((cat) => (
              <button
                className={`${activeCat === cat && "bg-orange-400"}`}
                onClick={() => setActiveCat(cat)}
                key={cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        <div className="space-x-5 space-y-3">
          <h2 className="text-xl font-bold">Choose A Type</h2>
          {painting_types.map((type) => (
            <button
              className={`${activeType === type && "bg-orange-400"}`}
              onClick={() => setActiveType(type)}
              key={type}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Generate;
