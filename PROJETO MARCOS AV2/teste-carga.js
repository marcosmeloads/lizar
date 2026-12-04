import http from 'k6/http';
import {check, sleep} from 'k6';
export const options = {
    //teste de carga - 50 usuarios por 30 segundos
    stage: [
        {duration: '10s', target:50},
        {duration: '30s', target:50},
        {duration: '10s', target:0},
        ],
};
export default function (){
    const res= http.get('http://localhost:3000/');
    check(res, {'status 200':(r)=>
    r.status === 200 });
    sleep(1);
}