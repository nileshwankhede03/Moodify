import { useContext } from 'react';
import { AuthContext } from '../auth.context';
import {register , login , logout , getCurrentUser} from '../services/auth.api.js'

export function useAuth()
{
    const context = useContext(AuthContext);
    const { user, isAuthenticated, loading, error, setUser, setLoading, setError} = context;
    
    
}