import { defineStore } from "pinia"
import { ref, inject } from "vue"
import AuthAPI from "../api/AuthAPI"

export const useUsuariosStore = defineStore('usuarios', ()=>{

    const toast = inject('toast')

    const crearUsuario = async(data)=>{
        try {
            await AuthAPI.register(data)
            toast.open({
                message: 'Usuario creado',
                type: 'success'
            })
        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response.data?.msg || 'Error interno',
                type: 'error'
            })
        }
    }

    return{
        crearUsuario
    }
})