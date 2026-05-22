const request = require('supertest');
const app = require('./server');

describe('CampusFlow Auth API Tests', () => {
    it('Should login successfully with correct credentials', async () => {
        const res = await request(app)
            .post('/api/login')
            .send({ username: 'admin', password: 'password123' });
        expect(res.statusCode).toEqual(200);
        expect(res.body.success).toBe(true);
    });

    it('Should fail to login with wrong credentials', async () => {
        const res = await request(app)
            .post('/api/login')
            .send({ username: 'admin', password: 'wrong' });
        expect(res.statusCode).toEqual(401);
    });
});