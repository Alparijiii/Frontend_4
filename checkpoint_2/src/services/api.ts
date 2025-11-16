import axios from "axios";

export const api = axios.create ({
    baseURL: "https://my-json-server.typicode.com/horizon-code-academy/fake-movies-api/"
})
