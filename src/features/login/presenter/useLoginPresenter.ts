import { useCallback, useState } from "react";

const useLoginPresenter = () => {
    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleUsernameChange = useCallback((text: string) => {
        setUsername(text);
    }, [])

    const handlePasswordChange = useCallback((text: string) => {
        setPassword(text);
    }, [])

    const handleLogin = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            // const response = await LoginApi.excute({})
            /* Navigate to Home, or Store auth token */
        } catch (err: any) {
            setError(err?.message ?? String(err));
        } finally {
            setIsLoading(false);
        }
    }, [username, password]);


    return {
        username,
        password,
        onChangeUserName: handleUsernameChange,
        onChangePassword: handlePasswordChange,
        onLogin: handleLogin,
        error,
        isLoading
    }
}

export default useLoginPresenter;