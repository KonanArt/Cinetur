"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcryptjs");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Seeding database...');
    const adminPassword = await bcrypt.hash('admin123', 10);
    const userPassword = await bcrypt.hash('user123', 10);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@cinetur.com' },
        update: {},
        create: {
            name: 'Administrador',
            email: 'admin@cinetur.com',
            password: adminPassword,
            role: 'ADMIN',
        },
    });
    await prisma.user.upsert({
        where: { email: 'user@cinetur.com' },
        update: {},
        create: {
            name: 'Usuário Teste',
            email: 'user@cinetur.com',
            password: userPassword,
            phone: '11999999999',
        },
    });
    const room1 = await prisma.room.create({
        data: {
            name: 'Sala 1',
            capacity: 80,
            type: '2D',
            seats: {
                create: generateSeats(8, 10),
            },
        },
    });
    const room2 = await prisma.room.create({
        data: {
            name: 'Sala 2 - IMAX',
            capacity: 120,
            type: 'IMAX',
            seats: {
                create: generateSeats(10, 12),
            },
        },
    });
    const movie1 = await prisma.movie.create({
        data: {
            title: 'Duna: Parte Dois',
            synopsis: 'Paul Atreides se une aos Fremen enquanto procura vingança contra os conspiradores que destruíram sua família.',
            duration: 166,
            genre: 'Ficção Científica',
            rating: '12',
            director: 'Denis Villeneuve',
            cast: 'Timothée Chalamet, Zendaya, Rebecca Ferguson',
            posterUrl: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
        },
    });
    const movie2 = await prisma.movie.create({
        data: {
            title: 'O Reino do Planeta dos Macacos',
            synopsis: 'Muitos anos após o reinado de César, um novo líder tiranico constrói seu império enquanto um jovem macaco empreende uma jornada que o levará a questionar tudo.',
            duration: 145,
            genre: 'Ficção Científica',
            rating: '12',
            director: 'Wes Ball',
            cast: 'Owen Teague, Freya Allan, Kevin Durand',
            posterUrl: 'https://image.tmdb.org/t/p/w500/gKkl37BQuKTanygYQG1pyYgLVgf.jpg',
        },
    });
    const movie3 = await prisma.movie.create({
        data: {
            title: 'Deadpool & Wolverine',
            synopsis: 'Deadpool recebe uma oferta da Autoridade de Variância do Tempo e recruta Wolverine para uma missão.',
            duration: 128,
            genre: 'Ação',
            rating: '16',
            director: 'Shawn Levy',
            cast: 'Ryan Reynolds, Hugh Jackman',
            posterUrl: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg',
        },
    });
    const now = new Date();
    const sessionTimes = ['14:00', '17:00', '20:00', '22:30'];
    for (let day = 0; day < 7; day++) {
        for (const time of sessionTimes) {
            const [hour, minute] = time.split(':').map(Number);
            const dateTime = new Date(now);
            dateTime.setDate(now.getDate() + day);
            dateTime.setHours(hour, minute, 0, 0);
            await prisma.session.create({
                data: {
                    movieId: [movie1, movie2, movie3][day % 3].id,
                    roomId: day % 2 === 0 ? room1.id : room2.id,
                    dateTime,
                    language: hour >= 20 ? 'LEG' : 'DUB',
                    price: hour >= 20 ? 35.0 : 28.0,
                },
            });
        }
    }
    await prisma.snack.createMany({
        data: [
            { name: 'Pipoca Pequena', description: 'Pipoca salgada 300ml', price: 18.0, category: 'FOOD' },
            { name: 'Pipoca Média', description: 'Pipoca salgada 500ml', price: 24.0, category: 'FOOD' },
            { name: 'Pipoca Grande', description: 'Pipoca salgada 700ml', price: 30.0, category: 'FOOD' },
            { name: 'Pipoca Doce', description: 'Pipoca caramelada 500ml', price: 26.0, category: 'FOOD' },
            { name: 'Refrigerante 500ml', description: 'Coca-Cola, Pepsi, Guaraná', price: 14.0, category: 'DRINK' },
            { name: 'Refrigerante 700ml', description: 'Coca-Cola, Pepsi, Guaraná', price: 18.0, category: 'DRINK' },
            { name: 'Água Mineral', description: '500ml sem gás', price: 8.0, category: 'DRINK' },
            { name: 'Suco Natural', description: '400ml - laranja ou maracujá', price: 16.0, category: 'DRINK' },
            { name: 'Combo Casal', description: '2x Pipoca Grande + 2x Refrigerante 700ml', price: 72.0, category: 'COMBO' },
            { name: 'Combo Família', description: '3x Pipoca Grande + 4x Refrigerante 500ml', price: 98.0, category: 'COMBO' },
            { name: 'Nachos', description: 'Nachos com queijo e jalapeño', price: 22.0, category: 'FOOD' },
            { name: 'Hot Dog', description: 'Salsicha, mostarda e ketchup', price: 20.0, category: 'FOOD' },
        ],
    });
    console.log('✅ Seed completed!');
    console.log('Admin: admin@cinetur.com / admin123');
    console.log('User: user@cinetur.com / user123');
}
function generateSeats(rows, cols) {
    const seats = [];
    const rowLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let r = 0; r < rows; r++) {
        for (let c = 1; c <= cols; c++) {
            seats.push({
                row: rowLetters[r],
                number: c,
                type: r === 0 ? 'VIP' : 'STANDARD',
            });
        }
    }
    return seats;
}
main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
//# sourceMappingURL=seed.js.map