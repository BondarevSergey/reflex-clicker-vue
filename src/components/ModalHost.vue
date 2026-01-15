<script setup lang="ts">
import { modalService } from '@/services/modalService.ts';
import { computed } from 'vue';

const modal = modalService.state;

const isVisible = computed(() => modal.isOpen && !!modalService.component);

const close = (result?: any): void => {
    modalService.close(result);
};
</script>

<template>
    <Teleport to="body">
        <div v-if="isVisible" class="modal">
            <div class="modal__inner">
                <component :is="modalService.component.value" v-bind="modal.props" @close="close" />
            </div>
        </div>
    </Teleport>
</template>

<style scoped lang="scss">
.modal {
    position: fixed;
    inset: 0;
    z-index: 1035;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 16px;
    background: var(--modal-backdrop-bg);

    &__inner {
        width: 520px;
        max-width: 100%;
        padding: 16px;
        border-radius: 16px;
        border: 1px solid var(--modal-border-color);
        background: var(--modal-content-bg);
    }
}
</style>
