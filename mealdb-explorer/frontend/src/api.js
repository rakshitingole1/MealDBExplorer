import axios from "axios";

const BASE_URL = "http://localhost:8080/api";

export const api = {
  search: (name) =>
    axios.get(`${BASE_URL}/search?meal=${name}`).then((res) => res.data),

  categories: () =>
    axios.get(`${BASE_URL}/categories`).then((res) => res.data),

  byCategory: (cat) =>
    axios
      .get(`${BASE_URL}/category/${encodeURIComponent(cat)}`)
      .then((res) => res.data),

  random: () => axios.get(`${BASE_URL}/random`).then((res) => res.data),

  lookup: (id) =>
    axios.get(`${BASE_URL}/meals/${id}`).then((res) => res.data),
};
