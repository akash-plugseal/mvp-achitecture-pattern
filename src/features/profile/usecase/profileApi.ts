import { Profile } from './../types/profile';

const API_URL = 'https://jsonplaceholder.com';

export const profileApiMock = {
    fetchProfile: async (): Promise<Profile> => {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
        const data = await response.json();

        return {
            id: data.id,
            name: data.name,
            email: data.email,
            phone: data.phone,
            website: data.website,
            address: {
                street: data.address.street,
                city: data.address.city,
                zipcode: data.address.zipcode
            },
            company: {
                name: data.company.name,
                catchPhrase: data.company.catchPhrase
            }
        }
    }
};
