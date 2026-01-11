<script setup lang="ts">
defineProps({
    message: String,
});
</script>

<template>
    <div class="form-error">
        {{ message }}
    </div>
</template>

<style scoped lang="scss">
.form-error {
    color: var(--form-input-text-error);
    font-size: 12px;
    line-height: 14px;
    text-align: left;
}
</style>
