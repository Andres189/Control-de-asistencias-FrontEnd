import { defineStore } from "pinia"
import { onMounted,ref,inject } from "vue"
import ApartadosAPI from "../api/ApartadosAPI"

export const useApartadosStore = defineStore('apartados', ()=>{

    const apartados=ref([])
    const apartadoSeleccionado = ref(null)
    const toast=inject('toast')

    onMounted(async()=>{
        await obtenerApartados()
    })

    const obtenerApartados= async()=>{
        try {
            const {data} = await ApartadosAPI.all()
            apartados.value = data
        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response?.data?.msg || 'Error al obtener apartados',
                type: 'error'
            })
        }
    }

    const crearApartado = async(data)=>{
        data.alumno = parseInt(data.alumno,10)
        if(!data){
            toast.open({
                message: 'Infromacion no válida',
                type: 'error'
            })
            return
        }

        try {
            await ApartadosAPI.create(data)
            toast.open({
                message: 'Apartado creado',
                type: 'success'
            })
            await obtenerApartados()
        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response.data?.msg || 'Error al crear apartado',
                type: 'error'
            })
        }
    }

    const eliminarApartado= async(id)=>{
        id = parseInt(id,10)

        if(!id){
            toast.open({
                message: 'Id inválido',
                type: 'error'
            })
            return
        }

        try {
            await ApartadosAPI.delete(id)
            toast.open({
                message: 'Apartado eliminado',
                type: 'success'
            })
            await obtenerApartados()
        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response.data?.msg || 'Error al eliminar apartado',
                type: 'error'
            })
        }

    }

    const insertNoAsistencia = async(id)=>{
        
        id= parseInt(id,10)

        if(isNaN(id)){
            toast.open({
                message: 'Id inválido',
                type: 'error'
            })
            return
        }

        try {
            
            await ApartadosAPI.noAsistencia(id)

            toast.open({
                message : 'Registro Actualizado',
                type: 'success'
            })

            obtenerApartados()

        } catch (error) {

            console.log(error)
            toast.open({
                msg: error.response.data?.msg || 'Error interno',
                type: 'error'
            })

        }

    }

    const registrarApartado = async(id,data)=>{
        id = parseInt(id,10)

        if(isNaN(id)){
            toast.open({
                message: 'Id inválido',
                type: 'error'
            })
            return
        }

        try {

            await ApartadosAPI.registro(id,data)

            toast.open({
                message : 'Registro Actualizado',
                type: 'success'
            })

            obtenerApartados()
            
        } catch (error) {
            console.log(error)
            toast.open({
                msg: error.response.data?.msg || 'Error interno',
                type: 'error'
            })
        }
    }

    return{
        apartados,
        apartadoSeleccionado,
        crearApartado,
        eliminarApartado,
        insertNoAsistencia,
        registrarApartado
    }
})