"use client"

import { useState } from "react"
import { MessageCircle, X } from "lucide-react"

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 bg-primary hover:bg-accent text-primary-foreground p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          aria-label="Open chat"
        >
          <MessageCircle className="w-5 h-5" />
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-0 bg-background rounded-lg shadow-xl overflow-hidden border border-border">
          <div className="flex items-center justify-between bg-primary text-primary-foreground p-3">
            <h3 className="font-semibold text-sm">Hỗ trợ</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-accent p-1 rounded transition-colors"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <iframe
            src="https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/10/17/03/20251017031533-UM6HCUVZ.json"
            className="w-72 h-96"
            title="Chatbot"
            allow="microphone; camera"
          />
        </div>
      )}
    </>
  )
}
