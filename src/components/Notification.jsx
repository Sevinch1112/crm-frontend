"use client"

import { useState, useEffect } from "react"
import { CheckCircle, XCircle, AlertCircle, Info, X } from "lucide-react"

const Notification = ({
  type = "info",
  title,
  message,
  isVisible = false,
  onClose,
  autoClose = true,
  duration = 5000,
}) => {
  const [show, setShow] = useState(isVisible)

  useEffect(() => {
    setShow(isVisible)
  }, [isVisible])

  useEffect(() => {
    if (show && autoClose) {
      const timer = setTimeout(() => {
        setShow(false)
        onClose && onClose()
      }, duration)

      return () => clearTimeout(timer)
    }
  }, [show, autoClose, duration, onClose])

  const types = {
    success: {
      icon: CheckCircle,
      bgColor: "bg-success-50",
      borderColor: "border-success-200",
      iconColor: "text-success-600",
      titleColor: "text-success-800",
      messageColor: "text-success-700",
    },
    error: {
      icon: XCircle,
      bgColor: "bg-danger-50",
      borderColor: "border-danger-200",
      iconColor: "text-danger-600",
      titleColor: "text-danger-800",
      messageColor: "text-danger-700",
    },
    warning: {
      icon: AlertCircle,
      bgColor: "bg-warning-50",
      borderColor: "border-warning-200",
      iconColor: "text-warning-600",
      titleColor: "text-warning-800",
      messageColor: "text-warning-700",
    },
    info: {
      icon: Info,
      bgColor: "bg-primary-50",
      borderColor: "border-primary-200",
      iconColor: "text-primary-600",
      titleColor: "text-primary-800",
      messageColor: "text-primary-700",
    },
  }

  // fallback qo'yamiz, type noto'g'ri bo'lsa ham ishlasin
  const config = types[type] || types["info"]
  const Icon = config.icon

  if (!show) return null

  return (
    <div
      className={`fixed top-4 right-4 z-50 max-w-sm w-full ${config.bgColor} ${config.borderColor} border rounded-lg shadow-lg transition-all duration-300 transform ${show ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
    >
      <div className="p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <Icon className={`h-5 w-5 ${config.iconColor}`} />
          </div>
          <div className="ml-3 w-0 flex-1">
            {title && <p className={`text-sm font-medium ${config.titleColor}`}>{title}</p>}
            {message && <p className={`text-sm ${config.messageColor} ${title ? "mt-1" : ""}`}>{message}</p>}
          </div>
          <div className="ml-4 flex-shrink-0 flex">
            <button
              className={`inline-flex ${config.iconColor} hover:opacity-75 focus:outline-none`}
              onClick={() => {
                setShow(false)
                onClose && onClose()
              }}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Notification
