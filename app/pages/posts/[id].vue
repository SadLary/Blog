<template>
  <div class="container">
    <div v-if="post" class="post">
      <NuxtLink to="/" class="back-link">← Назад к списку</NuxtLink>
      
      <article class="post-content">
        <header class="post-header">
          <h1 class="post-title">{{ post.title }}</h1>
          <div class="post-meta">
            <span>Создан: {{ formatDate(post.createdAt) }}</span>
            <span v-if="post.updatedAt !== post.createdAt">
              • Обновлен: {{ formatDate(post.updatedAt) }}
            </span>
          </div>
        </header>
        
        <div class="post-body">
          <p>{{ post.content }}</p>
        </div>
        
        <div class="post-actions">
          <NuxtLink to="/" class="btn btn-secondary">Назад</NuxtLink>
          <NuxtLink :to="`/edit/${post.id}`" class="btn btn-primary">
            Редактировать
          </NuxtLink>
          <button 
            class="btn btn-danger" 
            @click="deletePost(post.id)"
          >
            Удалить
          </button>
        </div>
      </article>
    </div>
    
    <div v-else class="not-found">
      <h2>Пост не найден</h2>
      <NuxtLink to="/" class="btn btn-primary">Вернуться на главную</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { BlogPost } from '@/types/post'
import { useBlogStore } from '~/stores/posts/post'

const route = useRoute()
const router = useRouter()
const blogStore = useBlogStore()

const post = ref<BlogPost | null>(null)

onMounted(() => {
    const postId = parseInt(route.params.id as string)
    const foundPost = blogStore.getPostById(postId)
  
  if (foundPost) {
    post.value = foundPost
  }
})

const deletePost = (id: number) => {
  if (confirm('Вы уверены, что хотите удалить этот пост?')) {
    blogStore.deletePost(id)
    router.push('/')
  }
}

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

.back-link {
  color: #007bff;
  text-decoration: none;
  margin-bottom: 2rem;
  display: inline-block;
}

.post-content {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.post-header {
  margin-bottom: 2rem;
  border-bottom: 1px solid #e0e0e0;
  padding-bottom: 1rem;
}

.post-title {
  margin: 0 0 1rem 0;
  color: #333;
  font-size: 2rem;
  word-break: break-all;
}

.post-meta {
  color: #666;
  font-size: 0.9rem;
}

.post-body {
  line-height: 1.6;
  color: #333;
  margin-bottom: 2rem;
}

.post-body > p {
  word-break: break-all;
}

.post-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.not-found {
  text-align: center;
  padding: 3rem;
}
</style>