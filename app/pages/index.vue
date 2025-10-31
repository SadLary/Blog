<template>
  <div class="container">
    <header class="header">
      <h1>Мой Блог</h1>
      <NuxtLink to="/create" class="btn btn-primary">
        Создать новый пост
      </NuxtLink>
    </header>

    <div v-if="posts.length === 0" class="empty-state">
      <p>Пока нет постов. Создайте первый!</p>
    </div>

    <div v-else class="posts-grid">
      <div
        v-for="post in posts"
        :key="post.id"
        class="post-card"
      >
        <h2 class="post-title">{{ post.title }}</h2>
        <p class="post-excerpt">{{ post.excerpt }}</p>
        <div class="post-meta">
          <span>{{ formatDate(post.createdAt) }}</span>
        </div>
        <div class="post-actions">
          <NuxtLink :to="`/posts/${post.id}`" class="btn btn-secondary">
            Читать
          </NuxtLink>
          <NuxtLink :to="`/edit/${post.id}`" class="btn btn-outline">
            Редактировать
          </NuxtLink>
          <button 
            class="btn btn-danger" 
            @click="handleDelete(post.id)"
          >
            Удалить
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useBlogStore } from '@/stores/posts/post'

const blogStore = useBlogStore()
const posts = ref(blogStore.getAllPosts)

// Принудительное обновление каждые 100мс при удалении
const forceUpdate = ref(0)

const handleDelete = (id: number) => {
  if (!confirm('Удалить пост?')) return
  
  blogStore.deletePost(id)
  
  // Форсируем обновление
  const interval = setInterval(() => {
    posts.value = [...blogStore.getAllPosts]
    forceUpdate.value++
  }, 100)
  
  setTimeout(() => {
    clearInterval(interval)
    posts.value = [...blogStore.getAllPosts]
  }, 1000)
}

// Обновляем при любых изменениях
watch(() => blogStore.getAllPosts, (newPosts) => {
  posts.value = newPosts
}, { deep: true })

// Обновляем при монтировании
onMounted(() => {
  posts.value = [...blogStore.getAllPosts]
})

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
}

.header h1 {
  color: #333;
  margin: 0;
}

.posts-grid {
  display: grid;
  gap: 2rem;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
}

.post-card {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.post-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.15);
}

.post-title {
  margin: 0 0 1rem 0;
  color: #333;
  font-size: 1.25rem;
  word-break: break-all;
}

.post-excerpt {
  color: #666;
  margin-bottom: 1rem;
  line-height: 1.5;
  word-break: break-all;
}

.post-meta {
  color: #999;
  font-size: 0.875rem;
  margin-bottom: 1rem;
}

.post-actions {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  color: #666;
}

.btn {
  display: inline-block;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  text-decoration: none;
  font-size: 0.875rem;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-primary {
  background: #007bff;
  color: white;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-outline {
  background: transparent;
  color: #007bff;
  border: 1px solid #007bff;
}

.btn-danger {
  background: #dc3545;
  color: white;
}

.btn:hover {
  opacity: 0.9;
}
</style>