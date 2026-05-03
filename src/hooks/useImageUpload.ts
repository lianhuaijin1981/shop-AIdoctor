import { useState, useCallback } from 'react'

interface ImageUploadHook {
  images: string[]
  uploading: boolean
  error: string | null
  addImages: (files: FileList | null) => void
  removeImage: (index: number) => void
  clearImages: () => void
}

function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export function useImageUpload(maxCount = 5): ImageUploadHook {
  const [images, setImages] = useState<string[]>([])
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const addImages = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return
      setUploading(true)
      setError(null)

      const fileArray = Array.from(files)
      if (images.length + fileArray.length > maxCount) {
        setError(`最多上传${maxCount}张图片`)
        setUploading(false)
        return
      }

      try {
        const dataUrls = await Promise.all(fileArray.map(readFileAsDataURL))
        setImages((prev) => [...prev, ...dataUrls])
      } catch {
        setError('图片读取失败')
      } finally {
        setUploading(false)
      }
    },
    [images.length, maxCount]
  )

  const removeImage = useCallback((index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }, [])

  const clearImages = useCallback(() => {
    setImages([])
    setError(null)
  }, [])

  return { images, uploading, error, addImages, removeImage, clearImages }
}
