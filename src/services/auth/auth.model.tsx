import { User } from '../user/user.model'

type AuthStore = {
  user: User | null
  isAuthChecked: boolean
  setUser: (user: User | null) => void
  setIsAuthChecked: (value: boolean) => void
  isAuthenticated: () => boolean
}

type LoginInput = {
    email: string
    password: string,
    device_type?: string
}

export {
    AuthStore,
    LoginInput
}

