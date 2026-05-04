import {defineStore} from 'pinia';
import { ref, inject, onMounted } from 'vue';
import RegistrosAPI from '../api/RegistrosAPI';

export const useRegistrosStore = defineStore('registros', ()=>{

    const registros = ref([])
    const toast = inject('toast')
    const claseSeleccionada = ref(null)

    onMounted(async () =>{
        await obtenerRegistros()
    })

    const obtenerRegistros = async () =>{
        try {
            const {data} = await RegistrosAPI.all()
            registros.value = data
        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response.data?.msg || 'Error al obtener los registros',
                type: 'error'
            })
        }
    }

    const guardarRegistro = async (id, data) => {

        if(!data.asistencia || !data.hora_salida){
            delete data.asistencia
            delete data.hora_salida
        }else{
            
            data.asistencia = parseInt(data.asistencia, 10)
            if(isNaN(data.asistencia) && data.asistencia){
                toast.open({
                    message: 'La asistencia debe ser un número',
                    type: 'error'
                })
            return
            }
        }

        if(!data){
            toast.open({
                message: 'No se ha seleccionado una clase',
                type: 'error'
            })
            return
        }

        try {
            await RegistrosAPI.create(id, data)
            toast.open({
                message: 'Registro guardado correctamente',
                type: 'success'
            })
            await obtenerRegistros()
        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response.data?.msg || 'Error al guardar el registro',
                type: 'error'
            })
        }


    }

    const insertNoAsistencia = async(id,registro)=>{
        id = parseInt(id,10)
        const fecha=({
            "fecha":registro.fecha
        })
        
        if(isNaN(id)){
            toast.open({
                message: 'Id inválido',
                type: error
            })
            return
        }

        try {

            await RegistrosAPI.noAsistencia(id,fecha)
            toast.open({
                message:'Registro Actualizado',
                type: 'success'
            })
            obtenerRegistros()

        } catch (error) {
            console.log(error)
            toast.open({
                msg: error.response.data?.msg || 'Error interno',
                type: 'error'
            })
        }
    }

    const eliminarRegistro = async(id)=>{
        id= parseInt(id,10)
        
        if(isNaN(id)){
            toast.open({
                message: 'Id inválido',
                type: error
            })
            return
        }

        try {
         
            await RegistrosAPI.delete(id)
            toast.open({
                message: 'Registro eliminado',
                type: 'success'
            })
            await obtenerRegistros()
            

        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response.data?.msg || 'Error al eliminar registro',
                type: 'error'
            })
        }


    }


    return{
        registros,
        obtenerRegistros,
        guardarRegistro,
        insertNoAsistencia,
        eliminarRegistro
    }
})