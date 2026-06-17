import { StyleSheet, View } from 'react-native';
import useLoginPresenter from './presenter/useLoginPresenter';
import LoginView from './view/LoginView';

const LoginScreen = () => {
    const props = useLoginPresenter();

    return (
        <View>
            <LoginView {...props} />
        </View>
    )
}

export default LoginScreen

const styles = StyleSheet.create({})