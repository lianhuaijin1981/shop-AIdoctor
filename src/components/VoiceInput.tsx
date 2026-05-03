import { Mic, MicOff, Volume2 } from 'lucide-react'
import { useSpeechRecognition } from '../hooks/useSpeechRecognition'
import { cn } from '../lib/utils'

interface VoiceInputProps {
  onTranscript?: (text: string) => void
  className?: string
}

export default function VoiceInput({ onTranscript, className }: VoiceInputProps) {
  const { isListening, transcript, interimTranscript, error, start, stop, supported } = useSpeechRecognition()

  if (!supported) {
    return (
      <div className={cn('text-xs text-slate-500', className)}>
        浏览器不支持语音识别
      </div>
    )
  }

  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      <button
        type="button"
        onClick={isListening ? stop : start}
        className={cn(
          'relative w-12 h-12 rounded-full flex items-center justify-center transition-all',
          isListening
            ? 'bg-rose-500/20 text-rose-400 animate-pulse'
            : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
        )}
      >
        {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        {isListening && (
          <>
            <span className="absolute inset-0 rounded-full bg-rose-500/20 animate-pulse-ring" />
            <span className="absolute -inset-2 rounded-full bg-rose-500/10 animate-pulse-ring" style={{ animationDelay: '0.3s' }} />
          </>
        )}
      </button>

      {isListening && (
        <div className="flex items-end gap-0.5 h-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className="w-1 bg-amber-500 rounded-full animate-wave"
              style={{
                height: `${20 + Math.random() * 60}%`,
                animationDelay: `${i * 0.15}s`,
              }}
            />
          ))}
        </div>
      )}

      {(transcript || interimTranscript) && (
        <div className="max-w-xs text-center">
          <p className="text-sm text-slate-300">{transcript}</p>
          {interimTranscript && <p className="text-sm text-slate-500">{interimTranscript}</p>}
          {onTranscript && transcript && (
            <button
              onClick={() => {
                onTranscript(transcript)
                stop()
              }}
              className="mt-2 flex items-center gap-1.5 mx-auto px-3 py-1 rounded-md bg-amber-500/10 text-amber-400 text-xs hover:bg-amber-500/20 transition-colors"
            >
              <Volume2 className="w-3 h-3" />
              确认发送
            </button>
          )}
        </div>
      )}

      {error && <p className="text-xs text-rose-400">{error}</p>}
    </div>
  )
}
