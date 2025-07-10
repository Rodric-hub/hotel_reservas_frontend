<template>
    <v-list>
        <div v-for="itemNavegation in itemsNavegation" :key="itemNavegation.value">
            <router-link :to="itemNavegation.to" v-if="itemNavegation.children.length == 0">
                <v-list-item :prepend-icon="itemNavegation.icon" :title="itemNavegation.title"
                    :value="itemNavegation.value"></v-list-item>
            </router-link>
            <v-list-group v-else :value="itemNavegation.value" fluid>
                <template v-slot:activator="{ props }">
                    <v-list-item v-bind="props" :prepend-icon="itemNavegation.icon" :title="itemNavegation.title"
                    :active-class="`${darkerColor}`">
                    </v-list-item>
                </template>
                <div
                    :class="{ 'my-2 border-l-4 border-gray-300 ml-3': !rail, 'my-2 border-l-4 border-gray-300': rail }">
                    <router-link :to="item.to" v-for="item in itemNavegation.children" :key="item.value"
                        class="rounded-md">
                        <v-list-item :prepend-icon="item.icon" :title="item.title" :value="item.value"
                            :active-class="`${darkerColor} rounded-md`"></v-list-item>
                    </router-link>
                </div>
            </v-list-group>
        </div>
    </v-list>
</template>


<script>
import store from '@/store';
export default {
    props: {
        rail: Boolean,
        itemsNavegation: Array
    },
    setup() {
        const colorSelect = store.state.color;
        const darkerColor = `${colorSelect}-darken-2`;

        return {
            colorSelect,
            darkerColor
        }
    }
}
</script>