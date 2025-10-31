<template>
  <div class="container">
    <header class="header">
      <h1>Редактировать пост</h1>
      <NuxtLink to="/" class="btn btn-secondary">Назад</NuxtLink>
    </header>

    <div v-if="post">
      <BlogPostForm
        :initial-data="{
          title: post.title,
          excerpt: post.excerpt,
          content: post.content
        }"
        submit-text="Обновить пост"
        @submit="updatePost"
        @cancel="goBack"
      />
    </div>
    
    <div v-else class="not-found">
      <h2>Пост не найден</h2>
      <NuxtLink to="/" class="btn btn-primary">Вернуться на главную</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { BlogPost, CreateBlogPost } from '@/types/post'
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

const updatePost = (postData: CreateBlogPost) => {
  if (post.value) {
    // Преобразуем CreateBlogPost в UpdateBlogPost для частичного обновления
    const updateData = {
      title: postData.title,
      content: postData.content,
      excerpt: postData.excerpt
    }
    blogStore.updatePost(post.value.id, updateData)
    router.push(`/posts/${post.value.id}`)
  }
}

const goBack = () => {
  router.push('/')
}
</script>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.header h1 {
  margin: 0;
  color: #333;
}

.not-found {
  text-align: center;
  padding: 3rem;
}
</style>