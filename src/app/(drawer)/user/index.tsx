import { AddButton } from "@/components/button";
import { SearchBar } from "@/components/search-bar";
import { GeneralStyles } from "@/styles/global-style";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const [isUserModalVisible, setIsUserModalVisible] = useState(false)
  const [mode, setMode] = useState<"add" | "edit">("add")
  return (
    <SafeAreaView style={GeneralStyles.container}>
      <AddButton page="User" onPress={() => {
        setIsUserModalVisible(true)
        setMode("add")
      }}/>
      <SearchBar placeholder="Cari User" />
    </SafeAreaView>
  );
}
