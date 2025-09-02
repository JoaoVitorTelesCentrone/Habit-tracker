import { Request, Response, NextFunction } from 'express';
import { supabase } from '../services/supabase';

export async function authenticate(req: Request, res: Response, next: NextFunction) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({ error: 'Token não fornecido' });
        }

        const token = authHeader.split(' ')[1];

        if (!token) {
            return res.status(401).json({ error: 'Token mal formatado' });
        }

        // Verifica o usuário pelo token JWT usando Supabase
        const { data, error } = await supabase.auth.getUser(token);

        if (error || !data.user) {
            return res.status(401).json({ error: 'Token inválido ou expirado' });
        }

        // Adiciona o usuário autenticado ao objeto da requisição
        (req as any).user = data.user;

        next();
    } catch (error: any) {
        return res.status(401).json({ error: error.message });
    }
}