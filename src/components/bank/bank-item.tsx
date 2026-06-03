import { GeneralStyles } from '@/styles/global-style';
import { Text, View } from "react-native";
import { EditDeleteButton } from '../button';

type BankItemProps = {
  id?: string
  bankName?: string,
  accountIdentifierNumber: string,
  accountName?: string,
  accountNumber?: string,
  onPress: () => void
}

const BankItem = (props: BankItemProps) => {
  return (
    <View style={GeneralStyles.rowItemContainer}>
      <View style={GeneralStyles.rowItemInfo}>
        <Text>{props.accountIdentifierNumber}</Text>
        <Text>{props.bankName}</Text>
        <Text>{props.accountName}</Text>
        <Text>{props.accountNumber}</Text>
      </View>
      <EditDeleteButton />
    </View>

  );
}

export {
  BankItem
};

