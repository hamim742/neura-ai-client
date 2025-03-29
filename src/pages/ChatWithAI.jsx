import { useEffect, useState } from "react";
import { Search, Mic, Send } from "lucide-react";
import useAxiosPublic from "../hooks/useAxiosPublic";
import { Comment } from "react-loader-spinner";
import useAuth from "../hooks/useAuth";
import loadingpage from "../assets/loadingpage.json";
import { useQuery } from "@tanstack/react-query";
import dayjs from "dayjs";
import Lottie from "lottie-react";
export default function ChatWithAI() {
  const [search, setSearch] = useState("");
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const axiosPublic = useAxiosPublic();
  const [visible, setVisible] = useState(true);
  const [prevScrollPos, setPrevScrollPos] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 10);
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);
  const {
    data: message = [],
    refetch,
    isPending,
  } = useQuery({
    enabled: !!user?.email,
    queryKey: ["message"],
    queryFn: async () => {
      const res = await axiosPublic.get(`/neura-ai/${user?.email}`);
      return res.data;
    },
  });
  console.log(message);
  const handelSearchBtn = async () => {
    console.log(search);
    setLoading(true);
    setVisible(false);
    setSearch("");
    const res = await axiosPublic.post("/neura-ai", {
      prompt: search,
      email: user?.email,
    });
    console.log(res);
    setSearch("");
    setLoading(false);
    refetch();
  };
  const normalDate = dayjs(message?.date).format("DD-MM-YYYY hh:mm A");
  console.log(message, normalDate);
  // if (isPending || loading) {
  //   console.log("first");
  //   return <div>Loading...</div>;
  // }

  return (
    <div>
      {isPending ? (
        <Lottie animationData={loadingpage} className="w-full min-h-screen flex items-center justify-center"></Lottie>
      ) : (
        <div className="flex flex-col items-center space-y-4 px-6 gap-80">
          {message.length <= 0 ? (
            <h2 className="text-xl font-semibold">What can I help with?</h2>
          ) : (
            <div className="w-full overflow-y-auto p-2 bg-white rounded">
              {message.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div className=" p-2 rounded-lg mb-4 ">
                    <p className="text-xs text-gray-400 text-left">
                      {normalDate}
                    </p>
                    <p className="text-sm leading-relaxed tracking-wide">
                      {msg?.prompt}
                    </p>
                  </div>
                </div>
              ))}
              <div>
                {loading && (
                  <Comment
                    visible={true}
                    height="80"
                    width="80"
                    ariaLabel="comment-loading"
                    wrapperStyle={{}}
                    wrapperClass="comment-wrapper"
                    color="#fff"
                    backgroundColor="#303030"
                  />
                )}
              </div>
            </div>
          )}
          <div
            className={`fixed bottom-0 left-0 w-full bg-white p-4 shadow-md flex transition-transform duration-300 ${
              visible ? "translate-y-0" : "translate-y-full"
            }`}
          >
            <input
              type="text"
              placeholder="Ask anything"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-full border border-gray-300 px-5 py-3 pl-12 pr-14 shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
            <Search
              className="absolute left-8 top-1/2 -translate-y-1/2 text-gray-500"
              size={20}
            />
            <Send
              onClick={handelSearchBtn}
              className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-900 cursor-pointer"
              size={20}
            />
          </div>
        </div>
      )}
    </div>
  );
}

// import React, { useState } from "react";
// import dayjs from "dayjs";
// import relativeTime from "dayjs/plugin/relativeTime";
// dayjs.extend(relativeTime);

// const ChatWithAI = () => {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");

//   const handleSend = () => {
//     if (!input.trim()) return;
//     const userMessage = {
//       text: input,
//       time: dayjs().format("h:mm A"),
//       sender: "user",
//     };
//     setMessages([...messages, userMessage]);
//     setInput("");

//     setTimeout(() => {
//       const botMessage = {
//         text: `You said: ${input}`,
//         time: dayjs().format("h:mm A"),
//         sender: "bot",
//       };
//       setMessages((prev) => [...prev, botMessage]);
//     }, 1000);
//   };

//   return (
//     <div className="w-full max-w-md mx-auto p-4 bg-gray-100 rounded-lg shadow-lg">
//       <div className="h-80 overflow-y-auto p-2 bg-white rounded">
//         {messages.map((msg, index) => (
//           <div
//             key={index}
//             className={`flex ${
//               msg.sender === "user" ? "justify-end" : "justify-start"
//             }`}
//           >
//             <div className="bg-blue-500 text-white p-2 rounded-lg max-w-xs mb-2">
//               <p className="text-sm">{msg.text}</p>
//               <p className="text-xs text-gray-300 text-right">{msg.time}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//       <div className="mt-2 flex">
//         <input
//           type="text"
//           className="flex-1 p-2 border rounded-l"
//           placeholder="Ask something..."
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//         />
//         <button
//           className="bg-blue-500 text-white p-2 rounded-r"
//           onClick={handleSend}
//         >
//           Send
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ChatWithAI;
