import api from "./axios";

export default{
    all(){
        return api.get('/historico')
    },
    filtro(fecha,entrada,salida){
        return api.get(`/historico/horario?desde=${entrada}&hasta=${salida}&fecha=${fecha}`)
    },
    archivar(){
        return api.post('/historico/archivar')
    }
}