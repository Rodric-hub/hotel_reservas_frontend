<template>
    <div class="w-full  flex px-1.5 py-1 container-header shadow-sm" :style="{ backgroundColor: selectedColor }">
        <v-btn variant="tonal" icon="mdi mdi-view-list" color="blue-grey-500" class="cursor-pointer btn-action-sidebar"
            size="small" @click.stop="onActionRail">
        </v-btn>

        <div v-if="!rail" class="flex justify-between w-full">
            <div class="flex flex-col text-white text-sm leading-tight">
                <span class="font-medium">{{ username }}</span>
                <span class="text-xs opacity-80">{{ rol }}</span>
            </div>

            <MenuAsPopover class="ml-4 pl-3" />
        </div>
    </div>
</template>

<script>
import store from '@/store';
import MenuAsPopover from '@/layouts/MenuAsPopover.vue';
import {computed} from 'vue'
export default {
    components: {
        MenuAsPopover
    },
    props: {
        rail: Boolean
    },
    data() {
        return {
            username: store.state.username,
            rol: store.state.role,
        };
    },
    emits: ['action-rail'],
    
   
    setup(_, { emit }) {

        const selectedColor = computed(() => {
            return store.state.color;
        });

        const onActionRail = () => {
            emit('action-rail');
        };

        return {
            onActionRail,
            selectedColor
        };
    }
};
</script>

<style scoped>
.btn-action-sidebar {
    display: block !important;
    margin-bottom: 5px;
    margin-right: 10px;

}

@media (max-width: 1000px) {


    .btn-action-sidebar {
        display: block !important;

    }
}
</style>
