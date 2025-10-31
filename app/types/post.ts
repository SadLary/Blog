export interface BlogPost {
  id: number
  title: string
  content: string
  excerpt: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateBlogPost {
  title: string
  content: string
  excerpt: string
}

export interface UpdateBlogPost {
  title?: string
  content?: string
  excerpt?: string
}

// Тип для данных в localStorage. Предпочитаю явно указывать типы, потому что могут возникать конфликты.
export interface StoredBlogPost {
  id: number
  title: string
  content: string
  excerpt: string
  createdAt: string // Date преобразуется в string при JSON.stringify
  updatedAt: string
}

// Тип для всей структуры localStorage
export interface BlogStorageData {
  posts: StoredBlogPost[]
  nextId: number
}