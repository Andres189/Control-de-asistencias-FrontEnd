import api from "./axios"

export default{
    login(data){
        return api.post('/auth/login', data)
    },
    getUsuario(){
        return api.get('/auth/usuarios')
    },
    logout(){
        return api.post('/auth/logout')
    },
    register(data){
        return api.post('/auth/register',data)
    },
    getUsuarios(){
        return api.get('/auth')
    }
}