import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

interface LoginViewProps {
    username: string;
    password: string;
    onChangeUserName?: (text: string) => void;
    onChangePassword?: (text: string) => void;
    onLogin?: () => void;
    isLoading?: boolean;
    error?: string | null;
}

const LoginView: React.FC<LoginViewProps> = ({
    username,
    password,
    onChangeUserName = () => { },
    onChangePassword = () => { },
    onLogin = () => { },
    isLoading = false,
    error
}) => {

    if (error) {
        return <View><Text>{error}</Text></View>
    }


    return (
        <View>
            <Text>Login Screen</Text>

            <View>
                <TextInput
                    placeholder='UserName'
                    value={username}
                    onChangeText={onChangeUserName}
                />

                <TextInput
                    placeholder='Password'
                    value={password}
                    onChangeText={onChangePassword}
                />
            </View>

            <View>
                <Button onPress={onLogin} title={isLoading ? "Loading..." : "Login"} />
            </View>
        </View>
    )
}

export default LoginView

const styles = StyleSheet.create({})