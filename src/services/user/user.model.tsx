type User = {
    id: string
    name: string
    email: string
    role: Role
}

type Role = 'ADMIN' | 'STAFF' | 'OPERATIONAL'

export {
    User
}
