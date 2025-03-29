import axios from "axios";

const axiosPublic = axios.create({
    baseURL: 'http://localhost:8000'
    // baseURL: 'https://job-task-again-server.vercel.app'
})
const useAxiosPublic = () => {

    return axiosPublic
};
export default useAxiosPublic