import { defineStore } from 'pinia'
import type { Notification } from '~/types'

interface NotificationState {
  notifications: Notification[]
}

export const useNotificationStore = defineStore('notification', {
  state: (): NotificationState => ({
    notifications: [],
  }),

  actions: {
    add(notification: Omit<Notification, 'id'>) {
      const id = `notif_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`
      const duration = notification.duration || 5000

      this.notifications.push({ ...notification, id })

      setTimeout(() => {
        this.remove(id)
      }, duration)
    },

    remove(id: string) {
      const index = this.notifications.findIndex(n => n.id === id)
      if (index !== -1) {
        this.notifications.splice(index, 1)
      }
    },

    success(title: string, message = '') {
      this.add({ type: 'success', title, message })
    },

    error(title: string, message = '') {
      this.add({ type: 'error', title, message, duration: 8000 })
    },

    warning(title: string, message = '') {
      this.add({ type: 'warning', title, message })
    },

    info(title: string, message = '') {
      this.add({ type: 'info', title, message })
    },
  },
})
