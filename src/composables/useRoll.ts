import { ref } from 'vue';

// Taps and motion events share the same gate until ThreeDice finishes both dice.
export function useRoll(start: () => boolean) {
    const isRolling = ref(false);

    function tryRoll(): boolean {
        if (isRolling.value || !start()) return false;
        isRolling.value = true;
        return true;
    }

    function finishRoll() {
        isRolling.value = false;
    }

    return { isRolling, tryRoll, finishRoll };
}
