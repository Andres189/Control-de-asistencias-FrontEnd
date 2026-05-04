import {defineStore} from 'pinia'
import { ref, onMounted, inject } from 'vue'
import TareasAPI from '../api/TareasAPI'
import { useAuthStore } from './auth'
import { validarObjeto } from '../helpers/validarObjeto'

export const useTareasStore = defineStore('tareas', ()=>{

    const tareas = ref([])
    const authStore = useAuthStore()
    const tareaSeleccionada = ref(null)

    const toast = inject('toast')

    onMounted(async()=>{
        obtenerTareas()
    })

    const obtenerTareas = async() =>{
        try {
            if(authStore.usuario.rol==="ADMIN"){
                const {data} = await TareasAPI.all()
                tareas.value = data
            }else{
                const {data} = await TareasAPI.taskByUser(authStore.usuario.id)
                tareas.value = data
            }
            
        } catch (error) {
            console.log(error)
            toast.open({
                message: 'Error al obtener tareas',
                type: 'error'
            })
        }
    }

    const obtieneTareaPorId = async(id) =>{

        if(!id){
            return toast.open({
                message: 'Id inválido',
                type: 'error'
            })
        }

        try {
            const {data} = await TareasAPI.taskById(id)
            return data
        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response?.data.msg || 'Error al obtener tarea',
                type: 'error'
            })
        }
    }

    const cambiarEstadoTarea = async(id,estado)=>{
        try {

            if(estado.fecha_fin === ''){
                return toast.open({
                    message: 'La tarea debe tener fecha de finalización',
                    type: 'error'
                })
            }

            await TareasAPI.stateTask(id,estado)
            toast.open({
                message: 'Estado de la tarea actualizado',
                type: 'success'
            })

            obtenerTareas()

        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response?.data?.msg || 'Error al actualizar estado',
                type: 'error'
            })
        }
    }

    const crearTarea = async(data)=>{
        try {
            if(!validarObjeto(data)){
                return toast.open({
                    message: 'Todos los campos son obligatorios',
                    type: 'error'
                })
            }

            await TareasAPI.create(data)

            toast.open({
                message:'Tarea creada'
            })

            obtenerTareas()

        } catch (error) {
            console.log(error)
            return toast.open({
                message: error.response?.data?.msg || 'Error interno',
                type: 'error'
            })
        }
    }

    const editarTarea = async(id,data) =>{
        if(!id){
            toast.open({
                message: 'Id inválido',
                type: 'error'
            })
        }

        if(!validarObjeto(data)){
            toast.open({
                message: 'Todos los campos son obligatorios',
                type: 'error'
            })
        }

        try {
            
            await TareasAPI.edit(id,data)

            toast.open({
                message: 'Tarea actualizada',
                type: 'success'
            })

            obtenerTareas()

        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response?.data?.msg || 'Error interno',
                type: 'error'
            })
        }
    }

    const eliminarTarea = async(id) =>{
        if(!id){
            toast.open({
                message: 'Id inválido',
                type: 'error'
            })
        }

        try {
            
            await TareasAPI.delete(id)

            toast.open({
                message: 'Tarea eliminada',
                type: 'success'
            })

            obtenerTareas()

        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response?.data?.msg || 'Error interno',
                type: 'error'
            })
        }
    }

    return{
        tareas,
        tareaSeleccionada,
        obtenerTareas,
        obtieneTareaPorId,
        cambiarEstadoTarea,
        crearTarea,
        editarTarea,
        eliminarTarea
    }
})