import api from "./axios"

export default{
    all(){
        return api.get('/salones')
    },
    findById(id){
        return api.get(`/salones/${id}`)
    },
    create(data){
        return api.post('/salones',data)
    },
    edit(id,data){
        return api.put(`/salones/${id}`,data)
    },
    delete(id){
        return api.delete(`/salones/${id}`)
    }
}

