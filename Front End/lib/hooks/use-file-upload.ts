import { useState, useCallback } from 'react'
import { useNotifications } from './use-notifications'

export interface UploadedFile {
  id: string
  name: string
  size: number
  type: string
  uploadedAt: Date
  progress: number
}

export function useFileUpload() {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const notifications = useNotifications()

  const uploadFile = useCallback(
    async (file: File) => {
      // Validate file
      const maxSize = 100 * 1024 * 1024 // 100MB
      if (file.size > maxSize) {
        notifications.error('File too large', 'Maximum file size is 100MB')
        return null
      }

      const uploadedFile: UploadedFile = {
        id: Date.now().toString(),
        name: file.name,
        size: file.size,
        type: file.type,
        uploadedAt: new Date(),
        progress: 0,
      }

      setFiles((prev) => [...prev, uploadedFile])
      setIsUploading(true)

      try {
        // Simulate file upload with progress
        for (let i = 0; i <= 100; i += 10) {
          await new Promise((resolve) => setTimeout(resolve, 100))
          setFiles((prev) =>
            prev.map((f) =>
              f.id === uploadedFile.id ? { ...f, progress: i } : f
            )
          )
        }

        notifications.success('File uploaded', `${file.name} uploaded successfully`)
        return uploadedFile
      } catch (error) {
        notifications.error('Upload failed', 'Please try again')
        setFiles((prev) => prev.filter((f) => f.id !== uploadedFile.id))
        return null
      } finally {
        setIsUploading(false)
      }
    },
    [notifications]
  )

  const uploadMultiple = useCallback(
    async (fileList: FileList | File[]) => {
      const uploaded: UploadedFile[] = []

      for (let i = 0; i < fileList.length; i++) {
        const file = fileList[i]
        const result = await uploadFile(file)
        if (result) {
          uploaded.push(result)
        }
      }

      return uploaded
    },
    [uploadFile]
  )

  const removeFile = useCallback((id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
  }, [])

  const clearFiles = useCallback(() => {
    setFiles([])
  }, [])

  return {
    files,
    isUploading,
    uploadFile,
    uploadMultiple,
    removeFile,
    clearFiles,
  }
}
