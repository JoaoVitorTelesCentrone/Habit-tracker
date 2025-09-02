import { Request, Response } from 'express';
import { supabase } from '../services/supabase';

export class HabitController {
    // Criar um novo hábito para o usuário autenticado
    async create(req: Request, res: Response) {
        try {
            const user = (req as any).user;
            const { title, description } = req.body;

            if (!title) {
                return res.status(400).json({ error: 'Título é obrigatório' });
            }

            const { data, error } = await supabase
                .from('habits')
                .insert([{ user_id: user.id, title, description }])
                .select()
                .single();

            if (error) {
                throw error;
            }

            return res.status(201).json(data);
        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    }

    // Listar todos os hábitos do usuário autenticado
    async findAll(req: Request, res: Response) {
        try {
            const user = (req as any).user;

            const { data, error } = await supabase
                .from('habits')
                .select('*')
                .eq('user_id', user.id);

            if (error) {
                throw error;
            }

            return res.json(data);
        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    }

    // Buscar um hábito específico pelo id, garantindo que pertence ao usuário
    async findOne(req: Request, res: Response) {
        try {
            const user = (req as any).user;
            const { id } = req.params;

            const { data, error } = await supabase
                .from('habits')
                .select('*')
                .eq('id', id)
                .eq('user_id', user.id)
                .single();

            if (error) {
                return res.status(404).json({ error: 'Hábito não encontrado' });
            }

            return res.json(data);
        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    }

    // Atualizar um hábito pelo id
    async update(req: Request, res: Response) {
        try {
            const user = (req as any).user;
            const { id } = req.params;
            const { title, description } = req.body;

            const { data, error } = await supabase
                .from('habits')
                .update({ title, description })
                .eq('id', id)
                .eq('user_id', user.id)
                .select()
                .single();

            if (error) {
                return res.status(404).json({ error: 'Hábito não encontrado ou não autorizado' });
            }

            return res.json(data);
        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    }

    // Deletar um hábito pelo id
    async delete(req: Request, res: Response) {
        try {
            const user = (req as any).user;
            const { id } = req.params;

            const { error } = await supabase
                .from('habits')
                .delete()
                .eq('id', id)
                .eq('user_id', user.id);

            if (error) {
                return res.status(404).json({ error: 'Hábito não encontrado ou não autorizado' });
            }

            return res.status(204).send();
        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    }
}