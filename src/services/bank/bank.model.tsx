type BankItemProps = {
    bankName?: string,
    accountIdentifierNumber: string,
    accountName?: string,
    accountNumber?: string,
}

type BankAccount = BankItemProps & {
    id: string
}

type CreateProfilePayload = BankItemProps

type BankAccountFilter = {
  search?: string
  per_page?: number
  page?: number
  id?: string
}
export {
    BankAccount, BankAccountFilter, BankItemProps, CreateProfilePayload
}

