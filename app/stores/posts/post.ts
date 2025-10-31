import { defineStore } from 'pinia'
import type { BlogPost, CreateBlogPost, UpdateBlogPost, StoredBlogPost, BlogStorageData } from '@/types/post'

export const useBlogStore = defineStore('blog', () => {
  const posts = ref<BlogPost[]>([])
  let nextId = 1

  const STORAGE_KEY = 'blog-posts'

  // Функция загрузки данных
  const loadFromStorage = (): void => {
    if (import.meta.client) {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        try {
          const parsed: BlogStorageData = JSON.parse(stored)
          
          posts.value = parsed.posts.map((post: StoredBlogPost): BlogPost => ({
            id: post.id,
            title: post.title,
            content: post.content,
            excerpt: post.excerpt,
            createdAt: new Date(post.createdAt),
            updatedAt: new Date(post.updatedAt)
          }))
          
          nextId = parsed.nextId || 1
        } catch (error) {
          console.error('Error loading posts from localStorage:', error)
          posts.value = []
        }
      }
    }
  }

  const saveToStorage = (): void => {
    if (import.meta.client) {
      try {
        const storedPosts: StoredBlogPost[] = posts.value.map((post: BlogPost): StoredBlogPost => ({
          id: post.id,
          title: post.title,
          content: post.content,
          excerpt: post.excerpt,
          createdAt: post.createdAt.toISOString(),
          updatedAt: post.updatedAt.toISOString()
        }))

        const data: BlogStorageData = {
          posts: storedPosts,
          nextId
        }
        
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
      } catch (error) {
        console.error('Error saving posts to localStorage:', error)
      }
    }
  }

  // Инициализация - вызываем загрузку сразу
  loadFromStorage()

  const getAllPosts = computed(() => {
    return [...posts.value].sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  })

  const getPostById = (id: number): BlogPost | undefined => {
    return posts.value.find(post => post.id === id)
  }

  const createPost = (postData: CreateBlogPost): BlogPost => {
    const newPost: BlogPost = {
      id: nextId++,
      ...postData,
      createdAt: new Date(),
      updatedAt: new Date()
    }
    
    posts.value.push(newPost)
    saveToStorage()
    return newPost
  }

  const updatePost = (id: number, postData: UpdateBlogPost): BlogPost | null => {
    const currentPost = posts.value.find(post => post.id === id)
    
    if (!currentPost) return null

    const updatedPost: BlogPost = {
      id: currentPost.id,
      title: postData.title ?? currentPost.title,
      content: postData.content ?? currentPost.content,
      excerpt: postData.excerpt ?? currentPost.excerpt,
      createdAt: currentPost.createdAt,
      updatedAt: new Date()
    }

    const postIndex = posts.value.findIndex(post => post.id === id)
    if (postIndex !== -1) {
      posts.value[postIndex] = updatedPost
      saveToStorage()
    }

    return updatedPost
  }

const deletePost = (id: number): boolean => {
  const postIndex = posts.value.findIndex(post => post.id === id)
  
  if (postIndex === -1) return false

  // Удаляем пост из массива
  posts.value.splice(postIndex, 1)
  
  // Сохраняем в localStorage
  saveToStorage()
  
  console.log(`Пост с ID ${id} удален. Осталось постов: ${posts.value.length}`)
  return true
}

  // Функция для принудительной перезагрузки данных
  const reloadFromStorage = (): void => {
    loadFromStorage()
  }

  return {
    posts,
    getAllPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost,
    reloadFromStorage,
    loadFromStorage,
    saveToStorage
  }
})