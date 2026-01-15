<script setup lang="ts">
import { computed, ref } from 'vue';
import { modalService } from '@/services/modalService.ts';
import ResultModal from '@/components/ResultModal.vue';
import BaseInput from '@/components/BaseInput.vue';
import ValidationError from '@/components/ValidationError.vue';
import { fillCellItemByIndex, getRandomCellIndex } from '@/helpers/game.helpers.ts';
import { CellState, DEFAULT_CELLS, WIN_SCORE } from '@/constants/game.consts.ts';
import type { Winner } from '@/models/game.model.ts';

const timeLimit = ref(1000);
const timeLimitValidations = computed(() => {
    if (!timeLimit.value) {
        return {
            invalid: true,
            error: 'Field is required',
        };
    }

    if (timeLimit.value < 500) {
        return {
            invalid: true,
            error: 'Min value is 500',
        };
    }

    return { invalid: false, error: '' };
});

const cells = ref<CellState[]>(DEFAULT_CELLS);
const playerScore = ref(0);
const computerScore = ref(0);

const activeCellIndex = ref<number | null>(null);
let timeout: ReturnType<typeof setTimeout> | null = null;

const winner = computed<Winner | null>(() => {
    if (playerScore.value >= WIN_SCORE) return 'player';
    if (computerScore.value >= WIN_SCORE) return 'computer';
    return null;
});

const startGame = (): void => {
    clearTimer();

    cells.value = DEFAULT_CELLS;
    activeCellIndex.value = null;
    playerScore.value = 0;
    computerScore.value = 0;

    startRound();
};

const userClickByCell = (index: number): void => {
    if (!activeCellIndex.value || activeCellIndex.value !== index) {
        return;
    }

    clearTimer();

    cells.value = fillCellItemByIndex(cells.value, index, CellState.GREEN);
    playerScore.value = playerScore.value + 1;
    activeCellIndex.value = null;

    startRound();
};

const handleTimeout = (): void => {
    cells.value = fillCellItemByIndex(cells.value, activeCellIndex.value!, CellState.RED);
    computerScore.value = computerScore.value + 1;
    activeCellIndex.value = null;

    startRound();
};

const startRound = (): void => {
    if (winner.value) {
        openModal();
        return;
    }

    const randomIndex = getRandomCellIndex(cells.value);

    activeCellIndex.value = randomIndex;
    cells.value = fillCellItemByIndex(cells.value, randomIndex, CellState.YELLOW);

    timeout = setTimeout(() => handleTimeout(), !timeLimitValidations.value.invalid ? timeLimit.value : 1000);
};

const clearTimer = (): void => {
    if (timeout !== null) {
        clearTimeout(timeout);
        timeout = null;
    }
};

const openModal = (): void => {
    modalService.open(ResultModal, { winner: winner.value }).then((result) => {
        if (result) {
            startGame();
        }
    });
};
</script>

<template>
    <div class="game">
        <div class="game__head">
            <div><strong>Player score:</strong> {{ playerScore }}</div>
            <div><strong>Computer score:</strong> {{ computerScore }}</div>
        </div>

        <div class="game__body">
            <div
                class="game__cell"
                v-for="(cell, index) in cells"
                :key="index"
                @click="userClickByCell(index)"
                :style="{ background: cell }"
            ></div>
        </div>

        <div class="game__footer">
            <button class="btn" @click="startGame">START</button>
        </div>

        <BaseInput v-model="timeLimit" type="number" label="Time limit (ms)" :invalid="timeLimitValidations.invalid">
            <template #error>
                <ValidationError :message="timeLimitValidations.error"></ValidationError>
            </template>
        </BaseInput>
    </div>
</template>

<style scoped lang="scss">
.game {
    width: 600px;
    max-width: 100%;
    margin: 0 auto;
    padding: 40px 0;

    &__head {
        display: flex;
        justify-content: space-between;
        margin-bottom: 20px;
    }

    &__body {
        display: grid;
        grid-template: repeat(10, 1fr) / repeat(10, 1fr);
        gap: 10px;
        width: 600px;
        height: 600px;
        margin-bottom: 20px;
    }

    &__footer {
        display: flex;
        justify-content: center;
    }
}
</style>
