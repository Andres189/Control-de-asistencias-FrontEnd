<script setup>
    import { useProfesoresStore } from '../../stores/profesores'
    import { ref, computed } from 'vue';

    const profesores = useProfesoresStore()
    const busqueda = ref('')

    const profesorFiltrado = computed(() => 
        profesores.profesores.filter(p =>
            p.nombre.toLowerCase().includes(busqueda.value.toLocaleLowerCase())
            ||
            p.paterno.toLowerCase().includes(busqueda.value.toLocaleLowerCase())
            ||
            p.materno.toLowerCase().includes(busqueda.value.toLocaleLowerCase())
        )
    )

;
</script>

<template>
    <div class="overflow-y-auto max-h-[900px] rounded-md shadow">
        <table class="min-w-full bg-white shadow rounded divide-y divide-gray-200">
            <thead class="bg-blue-950 text-white sticky top-0 z-10">
                <tr>
                    <th class="py-2 px-4 text-left">Id</th>
                    <th class="py-2 px-4 text-left">
                        <div class="flex flex-col-gap-1 items-center">
                            <span>Profesor</span>
                            <input
                                type="text"
                                v-model="busqueda"
                                placeholder="Buscar profesor por nombre"
                                class="p-1 border border-gray-300 rounded-md w-full max-w-xs ml-3"
                            />
                        </div>
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr
                    v-for="profesor in profesorFiltrado"
                    :key="profesor.id"
                    class="border-b hover:bg-blue-100 hover:cursor-pointer"
                    @click="profesores.profesorControl(profesor)"
                >
                    <td class="py-2 px-4">{{ profesor.id }}</td>
                    <td class="py-2 px-4">{{ profesor.nombre + ' ' + profesor.paterno + ' ' + profesor.materno }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>