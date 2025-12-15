import { ref, computed, watchEffect } from 'vue';
import { useStorage } from '../utils/hooks';

function useTodos() {
    let title = ref("");
    let todos=useStorage('todos',[]);
    function addTodo() {
        if(!title.value) return;
        todos.value.push({
            title: title.value,
            done: false,
        });
        title.value = "";
    }
    function clear() {
        todos.value = todos.value.filter((v) => !v.done);
    }
    let active = computed(() => {
        return todos.value.filter((v) => !v.done).length;
    });
    let all = computed(() => todos.value.length);
    let allDone = computed({
        get: function () {
            return active.value === 0;
        },
        set: function (value) {
            todos.value.forEach((todo) => {
                todo.done = value;
            });
        },
    });
    return { title, todos, addTodo, clear, active, all, allDone };
}

export default useTodos;