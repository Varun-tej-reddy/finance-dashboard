import { useEffect, useState } from 'react'

const getInitialValue = (initialValue) =>
  typeof initialValue === 'function' ? initialValue() : initialValue

export const useLocalStorageState = (key, initialValue, options = {}) => {
  const { validate } = options

  const [state, setState] = useState(() => {
    if (typeof window === 'undefined') {
      return getInitialValue(initialValue)
    }

    const savedValue = localStorage.getItem(key)
    if (!savedValue) {
      return getInitialValue(initialValue)
    }

    try {
      const parsed = JSON.parse(savedValue)
      if (validate && !validate(parsed)) {
        return getInitialValue(initialValue)
      }
      return parsed
    } catch {
      return getInitialValue(initialValue)
    }
  })

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    localStorage.setItem(key, JSON.stringify(state))
  }, [key, state])

  return [state, setState]
}
