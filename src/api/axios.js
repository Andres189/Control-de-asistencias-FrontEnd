import axios from 'axios'

const api = axios.create({
    baseURL : import.meta.env.VITE_API_URL,
    withCredentials: true //acepte la Cookie Auth
})

export default api