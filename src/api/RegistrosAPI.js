import api from "./axios"

export default {
    all(){
        return api.get('/clasesRegistros')
    },
    create(id,data){
        return api.post(`/clasesRegistros/${id}`,data)
    },
    delete(id){
        return api.delete(`/clasesRegistros/${id}`)
    },
    noAsistencia(id,data){
        return api.post(`/clasesRegistros/noAsistencia/${id}`,data)
    }

}