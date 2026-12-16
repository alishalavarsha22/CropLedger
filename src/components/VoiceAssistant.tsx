import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { Language, Translations } from '../i18n/translations';
import {
  CycleSummary,
  DashboardMetrics,
  ExpenseCategory,
} from '../types/ledger';
import {
  getSpeechLangCode,
  processFarmVoiceQuery,
  speakReply,
  stopSpeaking,
} from '../utils/voiceAssistant';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  readonly length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: {
    readonly length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  lang: Language;
}

interface VoiceAssistantProps {
  language: Language;
  t: Translations;
  summaries: CycleSummary[];
  metrics: DashboardMetrics;
  selectedCycleId: string;
  onAddExpense: (data: {
    cycleId: string;
    date: string;
    category: ExpenseCategory;
    amount: number;
    notes: string;
  }) => void;
}

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export function VoiceAssistant({
  language,
  t,
  summaries,
  metrics,
  selectedCycleId,
  onAddExpense,
}: VoiceAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [micError, setMicError] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Preload speech synthesis voices on mount
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      const handleVoices = () => {
        window.speechSynthesis.getVoices();
      };
      window.speechSynthesis.addEventListener?.('voiceschanged', handleVoices);
      return () => {
        window.speechSynthesis.removeEventListener?.(
          'voiceschanged',
          handleVoices
        );
      };
    }
  }, []);

  // Cleanup recognition and speech on unmount
  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      if (next) {
        stopSpeaking();
        setIsSpeaking(false);
      }
      return next;
    });
  };

  const handleClose = () => {
    recognitionRef.current?.abort();
    setIsListening(false);
    stopSpeaking();
    setIsSpeaking(false);
    setIsOpen(false);
  };

  const submitQuery = (rawQuery: string) => {
    const trimmed = rawQuery.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      lang: language,
    };

    const result = processFarmVoiceQuery(
      trimmed,
      language,
      summaries,
      metrics,
      selectedCycleId
    );

    if (result.addedExpense) {
      onAddExpense(result.addedExpense);
    }

    const assistantMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      sender: 'assistant',
      text: result.reply,
      lang: language,
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setTextInput('');
    setMicError('');

    if (!isMuted) {
      speakReply(
        result.reply,
        language,
        () => setIsSpeaking(true),
        () => setIsSpeaking(false)
      );
    }
  };

  const handleStartStopListening = () => {
    setMicError('');

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setMicError(t.voiceMicUnsupported);
      return;
    }

    try {
      stopSpeaking();
      setIsSpeaking(false);

      const recognition = new Ctor();
      recognition.lang = getSpeechLangCode(language);
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.continuous = false;

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        setIsListening(false);
        if (transcript.trim()) {
          submitQuery(transcript);
        }
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        if (
          event.error === 'not-allowed' ||
          event.error === 'service-not-allowed' ||
          event.error === 'audio-capture'
        ) {
          setMicError(t.voiceMicBlocked);
        } else if (event.error !== 'aborted' && event.error !== 'no-speech') {
          setMicError(t.voiceMicBlocked);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
      setMicError(t.voiceMicBlocked);
    }
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitQuery(textInput);
  };

  const handleReplay = (msg: ChatMessage) => {
    if (isMuted) {
      setIsMuted(false);
    }
    speakReply(
      msg.text,
      msg.lang,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  return (
    <div className="no-print fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {isOpen && (
        <section
          role="dialog"
          aria-label={t.voiceTitle}
          className="w-[calc(100vw-2.5rem)] sm:w-96 max-h-[75vh] bg-white border border-slate-200 rounded-xl shadow-lg flex flex-col overflow-hidden"
        >
          {/* Chat Header */}
          <div className="px-4 py-3 border-b border-slate-200 flex items-start justify-between gap-3 bg-slate-50/70">
            <div className="min-w-0">
              <h2 className="font-display text-sm font-semibold text-slate-900">
                {t.voiceTitle}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5 truncate">
                {t.voiceSubtitle}
              </p>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? t.voiceUnmute : t.voiceMute}
                title={isMuted ? t.voiceUnmute : t.voiceMute}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  isMuted
                    ? 'text-red-700 bg-red-50 hover:bg-red-100'
                    : isSpeaking
                      ? 'text-emerald-800 bg-emerald-50 hover:bg-emerald-100'
                      : 'text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                onClick={handleClose}
                aria-label={t.close}
                className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-200/70 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Conversation Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[220px] max-h-[340px] bg-white">
            {/* Welcome Message */}
            <div className="flex flex-col items-start gap-1">
              <div className="max-w-[88%] px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 bg-slate-100 rounded-xl rounded-tl-sm leading-relaxed">
                {t.voiceWelcome}
              </div>
              <button
                type="button"
                onClick={() =>
                  handleReplay({
                    id: 'welcome',
                    sender: 'assistant',
                    text: t.voiceWelcome,
                    lang: language,
                  })
                }
                className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-800 hover:text-emerald-900 px-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>{t.voiceReplay}</span>
              </button>
            </div>

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col gap-1 ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed rounded-xl ${
                    msg.sender === 'user'
                      ? 'bg-emerald-700 text-white rounded-tr-sm'
                      : 'bg-slate-100 text-slate-800 rounded-tl-sm'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.sender === 'assistant' && (
                  <button
                    type="button"
                    onClick={() => handleReplay(msg)}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-800 hover:text-emerald-900 px-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>{t.voiceReplay}</span>
                  </button>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick-tap Suggestions */}
          <div className="px-4 py-2 border-t border-slate-100 bg-slate-50/50 flex gap-1.5 overflow-x-auto">
            {t.voicePrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => submitQuery(prompt)}
                className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Mic Error Notice */}
          {micError && (
            <div
              role="alert"
              className="mx-3 mt-2 px-3 py-2 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg"
            >
              {micError}
            </div>
          )}

          {/* Voice + Text Fallback Input Bar */}
          <form
            onSubmit={handleTextSubmit}
            className="p-3 border-t border-slate-200 bg-white flex items-center gap-2"
          >
            <button
              type="button"
              onClick={handleStartStopListening}
              aria-label={isListening ? t.voiceListening : t.voiceTapToSpeak}
              title={isListening ? t.voiceListening : t.voiceTapToSpeak}
              className={`min-w-[44px] min-h-[44px] px-3 rounded-lg inline-flex items-center justify-center gap-1.5 text-xs font-medium shrink-0 transition-colors cursor-pointer ${
                isListening
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-emerald-700 hover:bg-emerald-800 text-white'
              }`}
            >
              {isListening ? (
                <>
                  <MicOff className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">{t.voiceListening}</span>
                </>
              ) : (
                <Mic className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <input
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder={t.voiceInputPlaceholder}
              aria-label={t.voiceInputPlaceholder}
              className="flex-1 min-w-0 min-h-[44px] px-3 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700"
            />

            <button
              type="submit"
              disabled={!textInput.trim()}
              aria-label={t.voiceSend}
              className="min-w-[44px] min-h-[44px] px-3 text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed border border-slate-300 rounded-lg inline-flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Bottom-Right Microphone Button */}
      <button
        type="button"
        onClick={() => {
          if (isOpen) {
            handleClose();
          } else {
            setIsOpen(true);
          }
        }}
        aria-expanded={isOpen}
        aria-label={t.voiceBtnLabel}
        className="inline-flex items-center gap-2 min-h-[48px] px-4 py-3 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-full shadow-lg border border-emerald-800/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
      >
        <Mic className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{t.voiceBtnLabel}</span>
      </button>
    </div>
  );
}
