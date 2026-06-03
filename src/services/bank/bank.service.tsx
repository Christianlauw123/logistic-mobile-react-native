import { AxiosResponse } from "axios";
import { apiClient, Paginated } from "../api-client";
import { BankAccount, BankAccountFilter, CreateProfilePayload } from "./bank.model";

const BankAccountService = {
  getBankAccounts: async (filters: BankAccountFilter): Promise<AxiosResponse<Paginated<BankAccount>>> => {
    return await apiClient.get<Paginated<BankAccount>>(`/bank_accounts`, { params: filters });
  },

  getBankAccount: async (id: string): Promise<AxiosResponse<BankAccount>> => {
    return await apiClient.get<BankAccount>(`/bank_accounts/${id}`);
  },

  createBankAccount: async (id: CreateProfilePayload): Promise<AxiosResponse<BankAccount>> => {
    return await apiClient.post<BankAccount>(`/bank_accounts`);
  },

  updateBankAccount: async (id: string, payload: CreateProfilePayload): Promise<AxiosResponse<BankAccount>> => {
    return await apiClient.put<BankAccount>(`/bank_accounts/${id}`, payload);
  },

  deleteBankAccount: async (id: string): Promise<AxiosResponse<void>> => {
    return await apiClient.delete<void>(`/bank_accounts/${id}`);
  }
};

export {
    BankAccountService
};
