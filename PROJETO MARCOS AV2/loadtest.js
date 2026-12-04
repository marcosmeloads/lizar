import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {

    stages: [
        { duration: '30s', target: 10 },
        { duration: '1m', target: 50 },
        { duration: '30s', target: 100 },
        { duration: '30s', target: 0 },
    ],

    thresholds: {

        http_req_duration: ['p(95)<1000'],

        http_req_failed: ['rate<0.01']

    }
};

export default function () {

    const resposta = http.get('http://localhost:3000/usuarios');

    check(resposta, {

        'Status 200': (r) => r.status === 200,

        'Resposta abaixo de 1 segundo': (r) => r.timings.duration < 1000

    });

    sleep(1);
}