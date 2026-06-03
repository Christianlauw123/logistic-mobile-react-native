

import { ButtonStyles } from "@/styles/global-style";
import { AntDesign, Entypo, FontAwesome5 } from '@expo/vector-icons';
import { Alert, Platform, Text, TouchableOpacity } from "react-native";

function showAlert(message: string) {
  if (Platform.OS === 'web') {
    window.alert(message);
  } else {
    Alert.alert(message);
  }
}

const EditDeleteButton = () => {
  return (
    <>
        <TouchableOpacity
            style={[ButtonStyles.actionButtonBase, ButtonStyles.editButtonColumn]}
            onPress={() => showAlert('Simple Button pressed')}
        >
            <Entypo name="edit" size={12} color="black" />
        </TouchableOpacity>
        <TouchableOpacity
            style={[ButtonStyles.actionButtonBase, ButtonStyles.deleteButtonColumn]}
            onPress={() => showAlert('Simple Button pressed')}
            >
            <FontAwesome5 name="trash" size={12} color="black" />
        </TouchableOpacity>
    </>
  );
}

type AddButtonProps = {
  page: string,
  onPress: () => void;
}

const AddButton = (props: AddButtonProps) => {
  return (
    <TouchableOpacity
        style={[ButtonStyles.actionButtonBase, ButtonStyles.addButton]}
        onPress={props.onPress}
    >
        <AntDesign name="plus-circle" size={12} color="black" />
        <Text style={ButtonStyles.textButton}>Tambah {props.page}</Text>
    </TouchableOpacity>
  );
}

export {
  AddButton, EditDeleteButton
};

