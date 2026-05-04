<script setup>
    import { useHorariosStore } from '../../stores/horarios'
    import { formatTime } from '../../helpers/time'

    const horariosStore = useHorariosStore()

;
</script>

<template>
    <div class="overflow-y-auto max-h-[900px] rounded-md shadow">
        <table class="min-w-full bg-white shadow rounded divide-y divide-gray-200">
            <thead class="bg-blue-950 text-white sticky top-0 z-10">
                <tr>
                    <th class="py-2 px-4 text-left">Id</th>
                    <th class="py-2 px-4 text-left">Hora Entrada</th>
                    <th class="py-2 px-4 text-left">Hora Salida</th>
                </tr>
            </thead>
            <tbody>
                <tr
                    v-for="horario in horariosStore.horarios"
                    :key="horario.id"
                    class="border-b hover:bg-blue-100 hover:cursor-pointer"
                    @click="horariosStore.horarioControl(horario)"

                >
                <td class="py-2 px-4 font-semibold">{{ horario.id }}</td>
                <td class="py-2 px-4 font-semibold">{{ formatTime(horario.hora_entrada) }}</td>
                <td class="py-2 px-4 font-semibold">{{ formatTime(horario.hora_salida) }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>


