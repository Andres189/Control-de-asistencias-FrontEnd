import api from "./axios";

export default{
    all(){
        return api.get('salonesApartados')
    },
    create(data){
        return api.post('salonesApartados',data)
    },
    delete(id){
        return api.delete(`salonesApartados/${id}`)
    },
    noAsistencia(id){
        return api.post(`salonesApartados/noAsistencia/${id}`)
    },
    registro(id,data){
        return api.post(`salonesApartados/${id}`,data)
    }
}

