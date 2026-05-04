<script setup>
    import { useSalonesStore } from '../../stores/salones'

    const salonesStore = useSalonesStore()

;
</script>

<template>
    <div class="overflow-y-auto max-h-[900px] rounded-md shadow">
        <table class="min-w-full bg-white shadow rounded divide-y divide-gray-200">
            <thead class="bg-blue-950 text-white sticky top-0 z-10">
                <tr>
                    <th class="py-2 px-4 text-left">ID</th>
                    <th class="py-2 px-4 text-left">Salon</th>
                </tr>
            </thead>
            <tbody>
                <tr
                    v-for="salon in salonesStore.salones"
                    :key="salon.id"
                    class="border-b hover:bg-blue-100 hover:cursor-pointer"
                    @click="salonesStore.salonControl(salon)"
                >
                    <td class="py-2 px-4 font-semibold">{{ salon.id }}</td>
                    <td class="py-2 px-4 font-semibold">{{ salon.nombre }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>