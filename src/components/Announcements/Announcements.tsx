import React, { useEffect, useState } from 'react'
import { IonButton, IonModal } from '@ionic/react'
import { api } from '../../Store/api'
import { useAuthStore, useAuthUser } from '../Login/authStore'
import styles from './Announcements.module.css'

export function Announcements() {
  const auth = useAuthStore((state) => state.auth)
  const user = useAuthUser()
  const token = useAuthStore((state) => state.token)
  const [texts, setTexts] = useState<string[]>([])
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!auth || user === null || !token) return

    let active = true
    api('getAnnouncements', { token })
      .then((res) => {
        if (!active || res?.error || !Array.isArray(res?.data)) return
        const list = res.data.filter(
          (item: unknown) => typeof item === 'string' && item.trim() !== ''
        )
        setTexts(list)
        setIndex(0)
      })
      .catch((error) => {
        console.error('Ошибка загрузки объявлений:', error)
      })

    return () => {
      active = false
    }
  }, [auth, user, token])

  const current = texts[index]
  if (!current) return null

  const close = () => setIndex((value) => value + 1)

  return (
    <IonModal
      isOpen
      backdropDismiss={false}
      className={styles.modal}
    >
      <div className={styles.card}>
        <p className={styles.text}>{current}</p>
        <IonButton expand="block" onClick={close}>Закрыть</IonButton>
      </div>
    </IonModal>
  )
}
