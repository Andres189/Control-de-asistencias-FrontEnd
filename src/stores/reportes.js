import {defineStore} from 'pinia'
import reportesAPI from '../api/reportesAPI'
import { ref, inject, onMounted, onUnmounted } from 'vue'
import { utils, writeFile } from 'xlsx'
import { formatTime } from '../helpers/time'

export const useReportesStore = defineStore('reportes', ()=>{

    const reportes = ref([])
    const toast = inject('toast')
    reportes.value = []

    const limpiarReportes = () =>{
        reportes.value = []
    }

    const getReportes = async(fechaInicio,fechaFin)=>{
        try {
            const {data} = await reportesAPI.getReportes(fechaInicio,fechaFin)
            reportes.value = [...data.historico, ...data.apartados]
        } catch (error) {
            console.log(error)
            toast.open({
                message: error.response.data?.msg || 'Error del servidor',
                type: 'error'
            })
        }
    }

    const transformarDatos = (data) =>{
        return data.map(item=> ({
            fehca: `${item.fecha.slice(0,10)}`,
            horario: formatTime(item.clase_programada?.horario.hora_entrada || item.horario.hora_entrada) + '-' + formatTime(item.clase_programada?.horario.hora_salida || item.horario.hora_salida),
            materia: item.clase_programada?.materia.nombre || item.materia.nombre,
            profesor : `${item.clase_programada?.profesor.nombre || item.profesor.nombre} ${item.clase_programada?.profesor.paterno || item.profesor.paterno} ${item.clase_programada?.profesor.materno || item.profesor.materno}`,
            salon: item.clase_programada?.salon.nombre || item.salon.nombre,
            actividad: item.actividad,
            inscritos : item.clase_programada?.materia.alumnos_inscritos || item.materia.alumnos_inscritos,
            hora_llegada : formatTime(item.hora_llegada),
            hora_salida : formatTime(item.hora_salida),
            asistencia : item.alumnos_asistencia >=0 ? item.alumnos_asistencia : item.alumno,
            Tipo : item.clase_programada ? 'Regular' : 'Prestamo'
        }))
    }

    const exportToExcel = (fechaInicio,fechaFin) =>{
        const data = transformarDatos(reportes.value)
        const ws = utils.json_to_sheet(data)
        const wb = utils.book_new()
        utils.book_append_sheet(wb,ws, "Reporte")
        writeFile(wb, `${fechaInicio} a ${fechaFin}.xlsx`)
        toast.open({
            message: 'Reporte generado',
            type: 'success'
        })
    }

    return{
        reportes,
        limpiarReportes,
        getReportes,
        exportToExcel
    }
})