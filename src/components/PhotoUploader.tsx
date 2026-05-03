import { useCallback } from 'react'
import { Upload, X, Camera, ImagePlus } from 'lucide-react'
import { useImageUpload } from '../hooks/useImageUpload'
import { cn } from '../lib/utils'

interface PhotoUploaderProps {
  maxCount?: number
  onChange?: (images: string[]) => void
  className?: string
}

export default function PhotoUploader({ maxCount = 5, onChange, className }: PhotoUploaderProps) {
  const { images, uploading, error, addImages, removeImage, clearImages } = useImageUpload(maxCount)

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      addImages(e.dataTransfer.files)
    },
    [addImages]
  )

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      addImages(e.target.files)
      onChange?.(images)
    },
    [addImages, images, onChange]
  )

  return (
    <div className={cn('space-y-2', className)}>
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        className="border-2 border-dashed border-slate-700 rounded-lg p-4 text-center hover:border-amber-500/50 transition-colors bg-slate-900/50"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
            <Upload className="w-5 h-5 text-slate-400" />
          </div>
          <p className="text-sm text-slate-400">
            拖拽图片到此处，或
            <label className="text-amber-400 cursor-pointer hover:underline mx-1">
              点击上传
              <input type="file" accept="image/*" multiple className="hidden" onChange={handleChange} />
            </label>
          </p>
          <div className="flex items-center gap-2 mt-1">
            <button
              type="button"
              onClick={() => {
                const input = document.createElement('input')
                input.type = 'file'
                input.accept = 'image/*'
                input.capture = 'environment'
                input.onchange = (e) => addImages((e.target as HTMLInputElement).files)
                input.click()
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-800 text-xs text-slate-300 hover:bg-slate-700 transition-colors"
            >
              <Camera className="w-3.5 h-3.5" />
              拍照
            </button>
            {images.length > 0 && (
              <button
                type="button"
                onClick={clearImages}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-800 text-xs text-slate-300 hover:bg-slate-700 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
                清空
              </button>
            )}
          </div>
        </div>
        {uploading && <p className="text-xs text-amber-400 mt-2">上传中...</p>}
        {error && <p className="text-xs text-rose-400 mt-2">{error}</p>}
        <p className="text-[10px] text-slate-600 mt-1">最多 {maxCount} 张，支持 JPG/PNG</p>
      </div>

      {images.length > 0 && (
        <div className="grid grid-cols-4 gap-2">
          {images.map((img, i) => (
            <div key={i} className="relative group aspect-square rounded-md overflow-hidden bg-slate-800">
              <img src={img} alt={`upload-${i}`} className="w-full h-full object-cover" />
              <button
                onClick={() => removeImage(i)}
                className="absolute top-1 right-1 w-5 h-5 rounded-full bg-slate-950/70 flex items-center justify-center text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          {images.length < maxCount && (
            <label className="aspect-square rounded-md border border-dashed border-slate-700 flex items-center justify-center cursor-pointer hover:border-amber-500/50 transition-colors bg-slate-900/30">
              <ImagePlus className="w-5 h-5 text-slate-600" />
              <input type="file" accept="image/*" multiple className="hidden" onChange={handleChange} />
            </label>
          )}
        </div>
      )}
    </div>
  )
}
