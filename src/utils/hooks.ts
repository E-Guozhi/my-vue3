/*
 * @Description: vue custom hooks
 * @Author: yiguozhi
 * @Date: 2025-12-15
 * @LastEditors: yiguozhi
 * @LastEditTime: 2025-12-15
 */
import { ref, watchEffect, watch } from "vue";
/**
 * 将指定键的数据与 localStorage 同步的简单 storage hook。
 *
 * @template T - 需要存储的数据类型。
 * @param {string} name - localStorage 的键名。
 * @param {T | T[]} [value=[]] - 初始值；默认空数组。
 * @returns {import('vue').Ref<T | T[]>} 响应式数据引用，值会与 localStorage 同步。
 */

const useStorage = <T = unknown>(name: string, value: T | T[] = []) => {
  const data = ref<T | T[]>(JSON.parse(localStorage.getItem(name) || "[]"));

  watchEffect(() => {
    localStorage.setItem(name, JSON.stringify(data.value));
  });

  return data;
};

function useFavicon(newIcon) {
  const favicon = ref(newIcon);

  const updateIcon = (icon) => {
    document.head.querySelectorAll(`link[rel*="icon"]`).forEach((el) => {
      if (el instanceof HTMLLinkElement) {
        el.href = `${icon}`;
      }
    });
  };
  const reset = () => (favicon.value = "/favicon.ico");

  watch(favicon, (i) => {
    updateIcon(i);
  });
  return { favicon, reset };
}
export { useStorage, useFavicon };
