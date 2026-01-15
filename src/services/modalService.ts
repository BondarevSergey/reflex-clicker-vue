import { reactive, readonly, shallowRef } from 'vue';

type Resolver = (value: any) => void;

const component = shallowRef<any>(null);

const state = reactive<{
    isOpen: boolean;
    props: Record<string, any>;
    resolve: Resolver | null;
}>({
    isOpen: false,
    props: {},
    resolve: null
});

export const modalService = {
    open(comp: any, props: Record<string, any> = {}) {
        return new Promise((resolve) => {
            component.value = comp;
            state.props = props;
            state.resolve = resolve;
            state.isOpen = true;
        });
    },

    close(result?: any) {
        component.value = null;
        state.isOpen = false;
        state.props = {};

        state.resolve?.(result);
        state.resolve = null;
    },

    state: readonly(state),

    component
};
