import { Request, Response } from 'express';
import { supabase } from '../services/supabase';

export class AuthController {
    async signInWithGoogle(req: Request, res: Response) {
        const { providerToken } = req.body;

        if (!providerToken) {
            return res.status(400).json({ error: 'Token do provedor é obrigatório' });
        }

        try {
            const { data, error } = await supabase.auth.signInWithIdToken({
                provider: 'google',
                token: providerToken,
            });

            if (error) throw error;

            return res.json({
                message: 'Login com Google realizado com sucesso',
                session: data.session,
                user: data.user,
            });
        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    }
}