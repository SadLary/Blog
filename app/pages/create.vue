<template>
  <div class="container">
    <header class="header">
      <h1>Создать новый пост</h1>
      <NuxtLink to="/" class="btn btn-secondary">Назад</NuxtLink>
    </header>

    <BlogPostForm
      :initial-data="initialData"
      submit-text="Создать пост"
      @submit="createPost"
      @cancel="goBack"
    />
  </div>
</template>

<script setup lang="ts">
import type { CreateBlogPost } from '@/types/post'
import { useBlogStore } from '~/stores/posts/post'

const router = useRouter()
const blogStore = useBlogStore()

const initialData: CreateBlogPost = {
  title: '',
  content: '',
  excerpt: ''
}

const createPost = (postData: CreateBlogPost) => {
  const newPost = blogStore.createPost(postData)
  router.push(`/posts/${newPost.id}`)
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
</style>