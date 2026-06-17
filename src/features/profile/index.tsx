import React from 'react'
import { StyleSheet, View } from 'react-native'
import useProfilePresenter from './presenter/useProfilePresenter'
import ProfileView from './view/ProfileView'

const ProfileScreen: React.FC = () => {
    const props = useProfilePresenter();

    return (
        <View style={{ flex: 1 }}>
            <ProfileView {...props} />
        </View>
    )
}

export default ProfileScreen

const styles = StyleSheet.create({})