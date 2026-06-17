import { useCallback, useEffect, useState } from "react";
import { Profile } from "../types/profile";
import { profileApiMock } from "../usecase/profileApi";

const useProfilePresenter = () => {
    const [profile, setProfile] = useState<Profile | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchProfile = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            const response: Profile = await profileApiMock.fetchProfile();
            setProfile(response);
        } catch (error: unknown) {
            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError(String(error) || "Error While fetching profile data");
            }
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProfile();
    }, [fetchProfile])

    return {
        profile,
        isLoading,
        error,
        onRefresh: fetchProfile
    }
}


export default useProfilePresenter;