import { BankForm } from "@/components/bank/bank-form";
import { BankItem } from "@/components/bank/bank-item";
import { AddButton } from "@/components/button";
import { SearchBar } from "@/components/search-bar";
import { BankAccount } from "@/services/bank/bank.model";
import { GeneralStyles } from "@/styles/global-style";
import { useState } from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const DATA = [
  {
    id: '1',
    bankName: 'BCA',
    accountIdentifierNumber: '1234567890',
    accountName: 'John Doe'
  },
  {
    id: '2',
    bankName: 'Mandiri',
    accountIdentifierNumber: '0987654321',
    accountName: 'Jane Doe'
  }
];

export default function Index() {
  const [isBankModalVisible, setIsBankModalVisible] = useState(false)
  const [mode, setMode] = useState<"add" | "edit">("add")
  const [selectedItem, setSelectedItem] = useState<BankAccount>()
  return (
    <SafeAreaView style={GeneralStyles.container}>
      <AddButton page="Akun Bank" onPress={() => {
        setIsBankModalVisible(true)
        setMode("add")
      }}/>
      <SearchBar placeholder="Cari Akun Bank" />
      <FlatList
        data={DATA}
        renderItem={({item}) => <BankItem onPress={() => setSelectedItem(item)} bankName={item.bankName} accountIdentifierNumber={item.accountIdentifierNumber} accountName={item.accountName} />}
        keyExtractor={item => item.accountIdentifierNumber}
      />

      <BankForm 
        modalVisible={isBankModalVisible} 
        onClose={() => setIsBankModalVisible(false)}
        bankAccount = {selectedItem}
        mode = {mode}
      />
    </SafeAreaView>
  );
}
