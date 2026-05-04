import api from "./axios";

export default{
    all(){
        return api.get('/tareas')
    },
    taskByUser(id){
        return api.get(`/tareas/${id}`)
    },
    stateTask(id,data){
        return api.post(`/tareas/${id}`,data)
    },
    taskById(id){
        return api.get(`/tareas/usuario/${id}`)
    },
    create(data){
        return api.post('/tareas',data)
    },
    edit(id,data){
        return api.put(`/tareas/${id}`,data)
    },
    delete(id){
        return api.delete(`/tareas/${id}`)
    }
}