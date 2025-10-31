<template>
  <form class="post-form" @submit.prevent="handleSubmit">
    <div class="form-group">
      <label for="title">Заголовок</label>
      <input
        id="title"
        v-model="formData.title"
        type="text"
        required
        placeholder="Введите заголовок поста"
      >
    </div>

    <div class="form-group">
      <label for="excerpt">Краткое описание</label>
      <textarea
        id="excerpt"
        v-model="formData.excerpt"
        required
        placeholder="Введите краткое описание"
        rows="3"
      />
    </div>

    <div class="form-group">
      <label for="content">Содержание</label>
      <textarea
        id="content"
        v-model="formData.content"
        required
        placeholder="Введите содержание поста"
        rows="10"
      />
    </div>

    <div class="form-actions">
      <button type="button" class="btn btn-secondary" @click="$emit('cancel')">
        Отмена
      </button>
      <button type="submit" class="btn btn-primary">
        {{ submitText }}
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import type { CreateBlogPost, UpdateBlogPost } from '@/types/post'

interface Props {
  initialData: CreateBlogPost
  submitText: string
}

// Разные эмиты для разных случаев
interface CreateEmits {
  (e: 'submit', data: CreateBlogPost): void
  (e: 'cancel'): void
}

interface UpdateEmits {
  (e: 'submit', data: UpdateBlogPost): void
  (e: 'cancel'): void
}

const props = defineProps<Props>()
const emit = defineEmits<CreateEmits | UpdateEmits>()

const formData = ref<CreateBlogPost>({
  title: props.initialData.title,
  excerpt: props.initialData.excerpt,
  content: props.initialData.content
})

const handleSubmit = () => {
  if (formData.value.title && formData.value.excerpt && formData.value.content) {
    emit('submit', { 
      title: formData.value.title,
      excerpt: formData.value.excerpt,
      content: formData.value.content
    })
  }
}
</script>
<style scoped>
.post-form {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.form-group {
  margin-bottom: 1.5rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #333;
}

input, textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

input:focus, textarea:focus {
  outline: none;
  border-color: #007bff;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 2rem;
}
</style>