import { BankAccount } from "@/services/bank/bank.model";
import { GeneralStyles } from "@/styles/global-style";
import { useEffect, useState } from "react";
import { Modal, View } from "react-native";

interface FormProps {
  modalVisible: boolean;
  onClose: () => void;
  bankAccount?: BankAccount
  mode: string
}

const BankForm = ({ modalVisible, onClose, bankAccount, mode }: FormProps) => {
    const [bankName, setBankName] = useState<string>("")
    const [accountIdentifierNumber, setAccountIdentifierNumber] = useState<string>("")
    const [accountNumber, setAccountNumber] = useState<string>("")
    const [accountName, setAccountName] = useState<string>("")

    useEffect(() => {
        if (mode === "edit" && bankAccount){
            setBankName(bankAccount.bankName as string)
            setAccountIdentifierNumber(bankAccount.accountIdentifierNumber as string)
            setAccountNumber(bankAccount.accountNumber as string)
            setAccountName(bankAccount.accountName as string)
        }
    }, [bankAccount])

    return (
        <Modal
            animationType="slide"
            visible={modalVisible}
            onRequestClose={onClose}
        >
            <View style={GeneralStyles.container}>
                <View>
                    {/* <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                        <div className="space-y-1">
                            <label htmlFor="bank_name" className="text-xs font-medium">Nama Bank</label>
                            <TextInput id="bank_name" value={bankName} onChange={(e) => setBankName(e.target.value)}  name="bank_name" placeholder="e.g. John Doe"/>
                        </div>
                        <div className="space-y-1">
                            <label htmlFor="account_identifier_number" className="text-xs font-medium">Nomor Unik Akun</label>
                            <TextInput id="account_identifier_number" value={accountIdentifierNumber} onChange={(e) => setAccountIdentifierNumber(e.target.value)} name="account_identifier_number" placeholder="e.g. 123456789" required />
                        </div>
                        <div className="space-y-1">
                            <label htmlFor="account_number" className="text-xs font-medium">Nomor Akun</label>
                            <TextInput id="account_number" value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} name="account_number" placeholder="e.g. 987654321" />
                        </div>
                        <div className="space-y-1">
                            <label htmlFor="account_name" className="text-xs font-medium">Nama Akun</label>
                            <TextInput id="account_name" value={accountName} onChange={(e) => setAccountName(e.target.value)} name="account_name" placeholder="e.g. John Doe" />
                        </div>
                        <div className="flex flex-col-reverse gap-2 pt-4 sm:flex-row sm:justify-end">
                            <Button type="button" variant="outline" onClick={() => setOpenMainAction(false)}>Batal</Button>
                            <Button type="submit" disabled={loading}>{loading ? "Menyimpan..." : "Simpan"}</Button>
                        </div>
                    </form> */}
                </View>
            </View>
        </Modal>
    );
}

export {
    BankForm
};

