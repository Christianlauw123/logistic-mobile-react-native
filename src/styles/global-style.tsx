import { StyleSheet } from "react-native";

const GeneralStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  rowItemContainer: {
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    flexDirection: 'row',
    borderColor: '#000',
    borderWidth: 0.1,
    borderRadius: 8
  },
  rowItemInfo: {
    flex: 1,
    marginEnd: 16,
  }
});

const ButtonStyles = StyleSheet.create({
    actionButtonBase: {
        borderColor: '#000',
        borderWidth: 0.1,
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    addButton: {
        backgroundColor: '#4BB8FA',
        flexDirection: 'row',
        margin: 16,
        padding: 8,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 4,
    },
    editButtonColumn: {
        backgroundColor: '#ECB65F',
    },
    deleteButtonColumn: {
        backgroundColor: '#E05454',
    },
    textButton: {
        marginLeft: 6, 
    }
})


const SearchBarStyles = StyleSheet.create({
  searchBar: {
    margin: 16,
    padding: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
  }
});
  
export {
    ButtonStyles, GeneralStyles, SearchBarStyles
};

