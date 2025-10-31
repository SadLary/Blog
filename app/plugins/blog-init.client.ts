import { useBlogStore } from "~/stores/posts/post"

export default defineNuxtPlugin(() => {
  // Этот плагин выполняется только на клиенте
  const blogStore = useBlogStore()
  
  // Гарантируем, что данные загружены
  blogStore.loadFromStorage()
  
  console.log('Blog store initialized from localStorage')
})