<script setup lang="ts">
defineProps<{
    winner: string;
}>();

const emit = defineEmits<{
    (e: 'close', value: boolean): void;
}>();

const close = (result = false) => {
    emit('close', result);
};
</script>

<template>
    <div class="result">
        <h2 class="title">{{ winner }} wins!</h2>

        <button class="btn" @click="close(true)">Restart game</button>
        <button class="btn" @click="close()">Ok</button>
    </div>
</template>

<style scoped lang="scss">
.result {
    text-align: center;
    padding-bottom: 20px;
}

.title {
    margin-bottom: 32px;
}

.btn + .btn {
    margin-left: 16px;
}
</style>
