import { Request, Response } from 'express';
import { supabase } from '../services/supabase';

export class UserController {
    async create(req: Request, res: Response) {
        try {
            const { data, error } = await supabase
                .from('users')
                .insert([req.body])
                .select();
            if (error) throw error;
            return res.status(201).json(data[0]);
        } catch (error: any) {
            return res.status(500).json({ error: error.message });
        }
    }

    async findOne(req: Request, res: Response) {
        try {
            const { data, error } = await supabase
                .from('users')
                .select('*')
                .eq('id', req.params.id)
                .single();
            if (error) throw error;
            if (!data) return res.status(404).json({ error: 'Usuário não encontrado' });
            return res.json(data);
        } catch (error: any) {
            return res.status(500).json({ error: error.message });
        }
    }

    async update(req: Request, res: Response) {
        try {
            const { data, error } = await supabase
                .from('users')
                .update(req.body)
                .eq('id', req.params.id)
                .select();
            if (error) throw error;
            if (!data || data.length === 0) return res.status(404).json({ error: 'Usuário não encontrado' });
            return res.json(data[0]);
        } catch (error: any) {
            return res.status(500).json({ error: error.message });
        }
    }

    async delete(req: Request, res: Response) {
        try {
            const { error } = await supabase
                .from('users')
                .delete()
                .eq('id', req.params.id);
            if (error) throw error;
            return res.json({ message: 'Usuário deletado com sucesso' });
        } catch (error: any) {
            return res.status(500).json({ error: error.message });
        }
    }

    async findAll(req: Request, res: Response) {
        try {
            const { data, error } = await supabase
                .from('users')
                .select('*');
            if (error) throw error;
            return res.json(data);
        } catch (error: any) {
            return res.status(500).json({ error: error.message });
        }
    }

    async getUserHabits(req: Request, res: Response) {
        try {
            const { data, error } = await supabase
                .from('habits')
                .select('*')
                .eq('userId', req.params.id);
            if (error) throw error;
            return res.json(data);
        } catch (error: any) {
            return res.status(500).json({ error: error.message });
        }
    }

    async getUserProgress(req: Request, res: Response) {
        try {
            const { data, error } = await supabase
                .from('progress')
                .select('*')
                .eq('userId', req.params.id);
            if (error) throw error;
            return res.json(data);
        } catch (error: any) {
            return res.status(500).json({ error: error.message });
        }
    }
}