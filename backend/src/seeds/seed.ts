import { supabase } from '../services/supabase';

const seedUsers = [
    { name: 'John Doe', email: 'john@example.com' },
    { name: 'Jane Doe', email: 'jane@example.com' },
];

const seedHabits = [
    { name: 'Beber água', description: '2L por dia' },
    { name: 'Exercício', description: '30min diários' },
    { name: 'Leitura', description: '20 páginas por dia' },
];

async function seed() {
    try {
        // Insert users
        const { data: users, error: userError } = await supabase
            .from('users')
            .insert(seedUsers)
            .select();

        if (userError) throw userError;

        // Insert habits for each user
        for (const user of users) {
            const userHabits = seedHabits.map(habit => ({
                ...habit,
                userId: user.id
            }));

            const { error: habitError } = await supabase
                .from('habits')
                .insert(userHabits);

            if (habitError) throw habitError;
        }

        console.log('Seed completed successfully!');
    } catch (error) {
        console.error('Seed failed:', error);
    }
}

seed();