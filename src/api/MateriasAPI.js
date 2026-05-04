import api from "./axios"

export default{
    all(){
        return api.get('/materias')
    },
    materiaById(id){
        return api.get(`/materias/${id}`)
    },
    create(data){
        return api.post('/materias',data)
    },
    delete(id){
        return api.delete(`/materias/${id}`)
    },
    edit(id,data){
        return api.put(`/materias/${id}`,data)
    }
}