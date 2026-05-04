import api from "./axios";

export default{
    all(){
        return api.get('/horarios')
    },
    create(data){
        return api.post('/horarios',data)
    },
    findById(id){
        return api.get(`/horarios/${id}`)
    },
    delete(id){
        return api.delete(`/horarios/${id}`)
    },
    edit(id,data){
        return api.put(`/horarios/${id}`,data)
    }
}