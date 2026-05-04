import api from './axios'

export default{
    all(){
        return api.get('/clasesProgramadas')
    },
    create(clase){
        return api.post('/clasesProgramadas', clase)
    },
    edit(id, clase){
        return api.put(`/clasesProgramadas/${id}`,clase)
    },
    delete(id){
        return api.delete(`/clasesProgramadas/${id}`)
    }
}