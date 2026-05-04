import api from './axios'

export default{
    all(){
        return api.get('/profesores')
    },
    profesorById(id){
        return api.get(`/profesores/${id}`)
    },
    create(data){
        return api.post('/profesores',data)
    },
    delete(id){
        return api.delete(`/profesores/${id}`)
    },
    edit(id,data){
        return api.put(`/profesores/${id}`,data)
    }
}
