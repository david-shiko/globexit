import { useState, useEffect } from 'react';
import axios from 'axios';
import type { UserDataVerbose } from './types';
import type { ServerResponse, User } from '../../backend/src/types/query.ts';


const api = axios.create({
    baseURL: 'http://localhost:3000',
    timeout: 5000, // 5 секунд таймаут
});


export const useUsers = () => {
    const [users, setUsers] = useState<UserDataVerbose[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const cancelToken = axios.CancelToken.source();

        const fetchData = async () => {
            setLoading(true);

            try {
                const { data } = await api.get<ServerResponse>('/', { params: {}, cancelToken: cancelToken.token });
                const users = data.data.map((
                    { hire_date, name, position_name, address, ...rest }: User) => (
                    { hireDate: new Date(hire_date), fullName: name, position: position_name, ...rest, }
                ));
                setUsers(users);
                setError(null);
            } catch (err) {
                if (!axios.isCancel(err)) {
                    setError(err instanceof Error ? err : new Error('Request failed'));
                }
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        return () => cancelToken.cancel('Component unmounted');
    }, []);

    return { users, loading, error, };
};


export const fetch_manually = async (term: string) => {
    try {
        const { data } = await api.get<ServerResponse[]>('/', { params: { term } });
        return data
    } catch (err) {
        console.log(`Refetch failed: ${String(err)}`);
        return {}
    }
};