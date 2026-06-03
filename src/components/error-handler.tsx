import { ErrorResponse } from "@/services/api-client";
import { Alert } from "react-native";

const ErrorHandler = (props: ErrorResponse) => {
    return Alert.alert(props.message)
}

export {
    ErrorHandler
};

