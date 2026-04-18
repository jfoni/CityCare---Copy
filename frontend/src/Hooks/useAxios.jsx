import axios from "axios";
import React from "react";

const useAxios = () => {
  const axiosInstance = axios.create({
    baseURL: "http://localhost:5000/api",
  });
  return axiosInstance;
};

export default useAxios;
