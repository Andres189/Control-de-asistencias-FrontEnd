import { defineStore } from 'pinia'
import { ref, inject } from 'vue'
import AuthAPI from '../api/AuthAPI'
import { useRouter } from 'vue-router'

export const useAuthStore = defineStore('auth', () =>{

    const usuario = ref([])
    const usuarios = ref([])
    const router = useRouter()
    const toast = inject('toast')

    const setUsuario = (data)=>{
        console.log(data)
        usuario.value = data
    }

    const getUsuarios = async() =>{
        try {
            const {data} = await AuthAPI.getUsuarios()
            usuarios.value = data
        } catch (error) {
            console.log(error)
            toast.open({
                message: 'Error al obtener usuarios',
                type: 'error'
            })
        }
    }

    const isAuth = () =>{
        !!usuario.value
    }

    const logout = async () =>{
        await AuthAPI.logout()
        usuario.value = null
        router.push({ name: 'login'})
    }

    return{
        usuario,
        usuarios,
        setUsuario,
        getUsuarios,
        isAuth,
        logout
    }
})