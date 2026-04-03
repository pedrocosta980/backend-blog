export type Login = {
  user: object,
  token: string,
  message?: string
}

export type Register = {
  name: string,
  email: string,
  password: string
}

export type RefreshToken = {
  id: string,
  token: string,
  createdAt: Date,
  updatedAt: Date,
  userId: string,
}