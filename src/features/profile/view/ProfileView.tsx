import React from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Profile } from '../types/profile';

interface ProfileViewProps {
    profile: Profile | null;
    isLoading?: boolean;
    error?: string | null;
    onRefresh?: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({
    profile,
    isLoading,
    error,
    onRefresh
}) => {

    if (isLoading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#007AFF" />
                <Text style={styles.loadingText}>Loading profile...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.errorText}>Error: {error}</Text>
                <TouchableOpacity onPress={onRefresh}>
                    <Text style={styles.retryText}>Tap to retry</Text>
                </TouchableOpacity>
            </View>
        );
    }

    if (!profile) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.noDataText}>No profile data available</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.name}>{profile.name}</Text>
                <Text style={styles.email}>{profile.email}</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Contact Information</Text>
                <Text style={styles.label}>Phone:</Text>
                <Text style={styles.value}>{profile.phone}</Text>

                <Text style={styles.label}>Website:</Text>
                <Text style={styles.value}>{profile.website}</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Address</Text>
                <Text style={styles.label}>Street:</Text>
                <Text style={styles.value}>{profile.address.street}</Text>

                <Text style={styles.label}>City:</Text>
                <Text style={styles.value}>{profile.address.city}</Text>

                <Text style={styles.label}>ZIP:</Text>
                <Text style={styles.value}>{profile.address.zipcode}</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Company</Text>
                <Text style={styles.label}>Name:</Text>
                <Text style={styles.value}>{profile.company.name}</Text>

                <Text style={styles.label}>Catch Phrase:</Text>
                <Text style={styles.value}>{profile.company.catchPhrase}</Text>
            </View>
        </ScrollView>
    );
};

export default ProfileView

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5'
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20
    },
    header: {
        backgroundColor: '#007AFF',
        padding: 30,
        alignItems: 'center',
        marginBottom: 20
    },
    name: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 8
    },
    email: {
        fontSize: 16,
        color: '#e0e0e0'
    },
    section: {
        backgroundColor: '#fff',
        padding: 20,
        marginHorizontal: 15,
        marginBottom: 15,
        borderRadius: 10
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#333'
    },
    label: {
        fontSize: 14,
        color: '#666',
        marginTop: 10,
        fontWeight: '600'
    },
    value: {
        fontSize: 16,
        color: '#333',
        marginTop: 4
    },
    loadingText: {
        marginTop: 20,
        fontSize: 16,
        color: '#666'
    },
    errorText: {
        fontSize: 18,
        color: '#FF3B30',
        textAlign: 'center',
        marginBottom: 10
    },
    retryText: {
        fontSize: 14,
        color: '#007AFF',
        textAlign: 'center'
    },
    noDataText: {
        fontSize: 16,
        color: '#666'
    }
});
